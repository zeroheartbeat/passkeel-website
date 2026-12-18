// Browser fingerprint & leak check (passkeel.com/fingerprint-check; passkeel-dev DESIGN.md D610).
// Everything here runs in the visitor's browser. The only request to our server is the IP lookup
// (GET /v1/tools/ip, nothing stored or logged); the WebRTC check asks a public STUN server for the
// address, as video-call sites do. Nothing this page measures is sent anywhere.

import { apiBase } from './apiBase';
import type { FpClientStrings } from '../i18n/pages/fingerprint-check/client-en';

/** The words of the results, in the page's language (src/i18n/pages/fingerprint-check/client-<locale>.ts). */
// Set by the page (setFpText) before any check runs; only the page's language is shipped.
let X = {} as FpClientStrings['check'];
export function setFpText(text: FpClientStrings['check']) { X = text; }

export type Status = 'pass' | 'info' | 'warn' | 'problem' | 'na';

export type Check = {
  id: string;
  title: string;
  status: Status;
  /** One plain sentence. */
  summary: string;
  /** Measured values, shown small. */
  details: [string, string][];
  /** What this check adds to the fingerprint ID (stable values only; never the IP). */
  fp?: string;
};

export type IpInfo = {
  ip: string;
  version?: number | null;
  country?: string | null;
  countryName?: string | null;
  region?: string | null;
  city?: string | null;
  timezone?: string | null;
  timezones?: string[];
  languages?: string[];
  asn?: number | null;
  org?: string | null;
  datacenter?: boolean | null;
  attribution?: string | null;
  /** false: only the address (the lookup endpoint isn't there). */
  full: boolean;
};

const STUN = 'stun:stun.l.google.com:19302';

/** The GPU name WebGL reported (for the WebGPU comparison). */
let lastRenderer = '';

// ---------------------------------------------------------------------------------------------
// helpers

async function sha256(text: string | ArrayBuffer | Uint8Array): Promise<string> {
  const data = typeof text === 'string' ? new TextEncoder().encode(text) : text;
  try {
    const d = await crypto.subtle.digest('SHA-256', data as BufferSource);
    return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    // No SubtleCrypto (plain http): a short FNV-1a, good enough to compare.
    const bytes = data instanceof Uint8Array ? data : new Uint8Array(data as ArrayBuffer);
    let h = 0x811c9dc5;
    for (const b of bytes) h = Math.imul(h ^ b, 0x01000193) >>> 0;
    return h.toString(16).padStart(8, '0');
  }
}
const short = (h: string) => h.slice(0, 16);

async function fetchJson(url: string, ms = 7000): Promise<{ status: number; body: any } | null> {
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), ms);
    const r = await fetch(url, { signal: ctl.signal, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' });
    clearTimeout(t);
    let body: any = null;
    try { body = await r.json(); } catch { /* not JSON */ }
    return { status: r.status, body };
  } catch {
    return null;
  }
}

/** UTC offset of a time zone now, in minutes (east positive); null for an unknown zone. */
export function offsetOf(tz: string, at = new Date()): number | null {
  try {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    const p: Record<string, number> = {};
    for (const x of f.formatToParts(at)) if (x.type !== 'literal') p[x.type] = Number(x.value);
    const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
    return Math.round((asUtc - Math.floor(at.getTime() / 1000) * 1000) / 60000);
  } catch {
    return null;
  }
}
export function fmtOffset(m: number | null): string {
  if (m === null) return '?';
  const s = m < 0 ? '-' : '+';
  const a = Math.abs(m);
  return `UTC${s}${Math.floor(a / 60)}${a % 60 ? ':' + String(a % 60).padStart(2, '0') : ''}`;
}

function isPrivateIp(ip: string): boolean {
  if (ip.includes(':')) {
    const l = ip.toLowerCase();
    return l === '::1' || l.startsWith('fe80') || l.startsWith('fc') || l.startsWith('fd') || l === '::';
  }
  const o = ip.split('.').map(Number);
  if (o.length !== 4 || o.some((n) => Number.isNaN(n))) return true;
  return o[0] === 10 || o[0] === 127 || (o[0] === 169 && o[1] === 254) || (o[0] === 172 && o[1] >= 16 && o[1] <= 31) ||
    (o[0] === 192 && o[1] === 168) || (o[0] === 100 && o[1] >= 64 && o[1] <= 127) || o[0] === 0;
}

type Os = 'Windows' | 'macOS' | 'Linux' | 'Android' | 'iOS' | 'ChromeOS' | 'unknown';
export function osFromUa(ua: string): Os {
  if (/iPhone|iPad|iPod/.test(ua)) return 'iOS';
  if (/Android/.test(ua)) return 'Android';
  if (/CrOS/.test(ua)) return 'ChromeOS';
  if (/Windows NT/.test(ua)) return 'Windows';
  if (/Mac OS X|Macintosh/.test(ua)) return 'macOS';
  if (/Linux|X11/.test(ua)) return 'Linux';
  return 'unknown';
}
const chromeMajor = (ua: string) => Number((ua.match(/(?:Chrome|CriOS|HeadlessChrome)\/(\d+)/) || [])[1] || 0);

// ---------------------------------------------------------------------------------------------
// 1. IP and network

export async function lookupIp(): Promise<IpInfo | null> {
  const base = apiBase();
  const r = await fetchJson(`${base}/v1/tools/ip`);
  if (r && r.status === 200 && r.body && typeof r.body.ip === 'string') return { ...r.body, full: true };
  // Not deployed yet (404) or unreachable: the plain address echo the app uses (D488).
  const e = await fetchJson(`${base}/v1/ip`);
  if (e && e.status === 200 && e.body && typeof e.body.ip === 'string') return { ip: e.body.ip, full: false };
  return null;
}

export function checkIp(ip: IpInfo | null): Check {
  const c: Check = { id: 'ip', title: X.titles.ip, status: 'na', summary: '', details: [] };
  if (!ip) {
    c.summary = X.ipLookupFailed;
    return c;
  }
  const place = [ip.city, ip.region, ip.countryName || ip.country].filter(Boolean).join(', ');
  c.details.push([X.ipAddress, ip.ip]);
  if (place) c.details.push([X.location, place]);
  if (ip.asn || ip.org) c.details.push([X.network, [ip.asn ? `AS${ip.asn}` : '', ip.org || ''].filter(Boolean).join(' ')]);
  if (!ip.full || !ip.country) {
    c.status = 'info';
    c.summary = X.ipNoLocation;
    return c;
  }
  if (ip.datacenter === true) {
    c.status = 'warn';
    c.details.push([X.networkType, X.hostingNetwork]);
    c.summary = X.ipHosting;
  } else if (ip.datacenter === false) {
    c.status = 'pass';
    c.details.push([X.networkType, X.notHostingNetwork]);
    c.summary = X.ipNotHosting;
  } else {
    c.status = 'info';
    c.summary = X.ipPlain;
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 2. Time zone and language vs the IP

export function checkTimezone(ip: IpInfo | null): Check {
  const c: Check = { id: 'timezone', title: X.titles.timezone, status: 'na', summary: '', details: [] };
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* none */ }
  const now = new Date();
  const own = tz ? offsetOf(tz, now) : null;
  const clock = -now.getTimezoneOffset();
  c.details.push([X.browserTz, tz ? `${tz} (${fmtOffset(own)})` : X.notReported]);
  c.details.push([X.dateOffset, fmtOffset(clock)]);
  c.fp = `${tz}|${clock}`;
  if (own !== null && own !== clock) {
    c.status = 'problem';
    c.summary = X.tzHalfChanged;
    return c;
  }
  if (!ip || !ip.timezone) {
    c.summary = X.tzUnknown;
    return c;
  }
  const ipOff = offsetOf(ip.timezone, now);
  c.details.push([X.ipTz, `${ip.timezone} (${fmtOffset(ipOff)})`]);
  const where = ip.countryName || ip.country;
  if (tz === ip.timezone || (own !== null && own === ipOff)) {
    c.status = 'pass';
    c.summary = X.tzPass(String(where));
  } else if ((ip.timezones || []).includes(tz)) {
    c.status = 'warn';
    c.summary = X.tzWarn(String(where));
  } else {
    c.status = 'problem';
    c.summary = X.tzProblem(fmtOffset(own), String(where), fmtOffset(ipOff));
  }
  return c;
}

export function checkLanguage(ip: IpInfo | null): Check {
  const c: Check = { id: 'language', title: X.titles.language, status: 'na', summary: '', details: [] };
  const langs = (navigator.languages && navigator.languages.length ? [...navigator.languages] : [navigator.language]).filter(Boolean);
  const prim = (l: string) => l.toLowerCase().split('-')[0];
  c.details.push([X.browserLangs, langs.join(', ') || X.none]);
  c.fp = langs.join(',');
  let intl = '';
  try { intl = Intl.DateTimeFormat().resolvedOptions().locale; } catch { /* none */ }
  if (intl) c.details.push([X.formattingLocale, intl]);
  if (langs[0] && navigator.language && langs[0].toLowerCase() !== navigator.language.toLowerCase()) {
    c.status = 'warn';
    c.summary = X.langMismatch;
    return c;
  }
  const common = ip?.languages || [];
  if (!ip || !ip.country || !common.length) {
    c.summary = X.countryUnknown;
    return c;
  }
  const where = ip.countryName || ip.country;
  c.details.push([X.commonIn(String(where)), common.join(', ')]);
  const first = prim(langs[0] || '');
  if (common.includes(first)) {
    c.status = 'pass';
    c.summary = X.langPass(String(where));
  } else if (langs.some((l) => common.includes(prim(l)))) {
    c.status = 'pass';
    c.summary = X.langPassListed(String(where));
  } else if (first === 'en') {
    c.status = 'info';
    c.summary = X.langEnglish(String(where));
  } else {
    c.status = 'warn';
    c.summary = X.langWarn(String(where));
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 3. WebRTC

export async function checkWebRtc(ip: IpInfo | null): Promise<Check> {
  const c: Check = { id: 'webrtc', title: X.titles.webrtc, status: 'na', summary: '', details: [] };
  const PC: typeof RTCPeerConnection | undefined = (window as any).RTCPeerConnection;
  if (!PC) {
    c.status = 'info';
    c.summary = X.rtcOff;
    return c;
  }
  const cands: { type: string; addr: string }[] = [];
  try {
    const pc = new PC({ iceServers: [{ urls: STUN }] });
    pc.createDataChannel('pk');
    const done = new Promise<void>((res) => {
      const t = setTimeout(res, 6000);
      pc.onicecandidate = (e) => {
        if (!e.candidate) { clearTimeout(t); res(); return; }
        const parts = e.candidate.candidate.split(' ');
        const addr = e.candidate.address || parts[4] || '';
        const type = e.candidate.type || parts[7] || '';
        if (addr) cands.push({ type, addr });
      };
    });
    await pc.setLocalDescription(await pc.createOffer());
    await done;
    pc.close();
  } catch {
    c.status = 'info';
    c.summary = X.rtcRefused;
    return c;
  }
  const uniq = [...new Map(cands.map((x) => [`${x.type} ${x.addr}`, x])).values()];
  const mdns = uniq.filter((x) => x.addr.endsWith('.local'));
  const publicIps = [...new Set(uniq.filter((x) => !x.addr.endsWith('.local') && !isPrivateIp(x.addr)).map((x) => x.addr))];
  const privateIps = [...new Set(uniq.filter((x) => !x.addr.endsWith('.local') && isPrivateIp(x.addr)).map((x) => x.addr))];
  c.details.push([X.publicSeen, publicIps.join(', ') || X.none]);
  c.details.push([X.localAddresses, privateIps.length ? privateIps.join(', ') : mdns.length ? X.hiddenMdns(mdns.length) : X.none]);
  const httpIp = ip?.ip || '';
  const v6 = (a: string) => a.includes(':');
  const other = publicIps.filter((a) => a !== httpIp);
  if (other.length && httpIp) {
    const sameFamily = other.filter((a) => v6(a) === v6(httpIp));
    if (sameFamily.length) {
      c.status = 'problem';
      c.summary = X.rtcLeak(sameFamily[0], httpIp);
    } else {
      c.status = 'warn';
      c.summary = X.rtcOther(other[0], v6(other[0]) ? 'IPv6' : 'IPv4');
    }
  } else if (other.length) {
    c.status = 'warn';
    c.summary = X.rtcNoCompare(other[0]);
  } else if (privateIps.length) {
    c.status = 'warn';
    c.summary = X.rtcLocal;
  } else if (publicIps.length) {
    c.status = 'pass';
    c.summary = X.rtcSame;
  } else if (mdns.length) {
    c.status = 'pass';
    c.summary = X.rtcMdns;
  } else {
    c.status = 'pass';
    c.summary = X.rtcBlocked;
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 4. Canvas and WebGL

function drawCanvas(): string | null {
  try {
    const cv = document.createElement('canvas');
    cv.width = 280; cv.height = 60;
    const x = cv.getContext('2d');
    if (!x) return null;
    x.textBaseline = 'top';
    x.font = "16px 'Arial'";
    x.fillStyle = '#f60';
    x.fillRect(120, 4, 70, 22);
    x.fillStyle = '#069';
    x.fillText('PassKeel fingerprint ✓ 😃', 4, 8);
    x.fillStyle = 'rgba(102, 204, 0, 0.7)';
    x.font = "18px 'Times New Roman'";
    x.fillText('PassKeel fingerprint ✓ 😃', 6, 30);
    x.beginPath(); x.arc(240, 30, 20, 0, Math.PI * 2); x.strokeStyle = '#9810fa'; x.stroke();
    return cv.toDataURL();
  } catch {
    return null;
  }
}

export async function checkCanvas(): Promise<Check> {
  const c: Check = { id: 'canvas', title: X.titles.canvas, status: 'info', summary: '', details: [] };
  const a = drawCanvas();
  const b = drawCanvas();
  if (!a || a.length < 200) {
    c.summary = X.canvasBlocked;
    return c;
  }
  const ha = short(await sha256(a));
  c.details.push([X.canvasHash, ha]);
  c.fp = ha;
  if (b && b !== a) {
    const hb = short(await sha256(b));
    c.details.push([X.secondReading, hb]);
    c.status = 'warn';
    c.summary = X.canvasNoise;
    return c;
  }
  c.summary = X.canvasInfo;
  return c;
}

export async function checkWebGl(): Promise<Check> {
  const c: Check = { id: 'webgl', title: X.titles.webgl, status: 'info', summary: '', details: [] };
  let gl: WebGLRenderingContext | null = null;
  try {
    const cv = document.createElement('canvas');
    gl = (cv.getContext('webgl') || cv.getContext('experimental-webgl')) as WebGLRenderingContext | null;
  } catch { /* none */ }
  if (!gl) {
    c.summary = X.webglNone;
    return c;
  }
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const vendor = String(ext ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR));
  const renderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
  const params = [gl.MAX_TEXTURE_SIZE, gl.MAX_RENDERBUFFER_SIZE, gl.MAX_VERTEX_ATTRIBS, gl.MAX_VARYING_VECTORS, gl.MAX_VERTEX_UNIFORM_VECTORS, gl.MAX_FRAGMENT_UNIFORM_VECTORS, gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS]
    .map((p) => String(gl!.getParameter(p)));
  const exts = (gl.getSupportedExtensions() || []).join(',');
  // A small drawing, read back.
  let pixels = '';
  try {
    gl.clearColor(0.2, 0.4, 0.6, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const px = new Uint8Array(4 * 16);
    gl.readPixels(0, 0, 4, 4, gl.RGBA, gl.UNSIGNED_BYTE, px);
    pixels = Array.from(px).join(',');
  } catch { /* none */ }
  const hash = short(await sha256([vendor, renderer, params.join(','), exts, pixels].join('|')));
  c.details.push([X.gpuVendor, vendor || X.notReported]);
  c.details.push([X.gpuRenderer, renderer || X.notReported]);
  c.details.push([X.webglHash, hash]);
  c.fp = hash;
  lastRenderer = renderer;

  const os = osFromUa(navigator.userAgent);
  const r = renderer.toLowerCase();
  const apple = /apple (m\d|gpu)|apple,|metal/.test(r);
  const d3d = /direct3d|d3d1[01]/.test(r);
  const mobileGpu = /adreno|mali|powervr|xclipse|immortalis/.test(r);
  const desktopGpu = /geforce|quadro|rtx|radeon|intel\(r\)|intel, |iris|uhd graphics|hd graphics/.test(r);
  const software = /swiftshader|llvmpipe|softpipe|microsoft basic render|warp/.test(r);
  let mismatch = '';
  if (apple && (os === 'Windows' || os === 'Android' || os === 'Linux' || os === 'ChromeOS')) mismatch = X.gpuApple(os);
  else if (d3d && os !== 'Windows' && os !== 'unknown') mismatch = X.gpuD3d(os);
  else if (os === 'iOS' && renderer && !/apple/.test(r)) mismatch = X.gpuNotApple;
  else if (os === 'Android' && desktopGpu) mismatch = X.gpuDesktopAndroid;
  else if ((os === 'Windows' || os === 'macOS') && mobileGpu) mismatch = X.gpuPhone(os);
  if (mismatch) {
    c.status = 'problem';
    c.summary = X.webglMismatch(mismatch);
  } else if (software) {
    c.status = 'warn';
    c.summary = X.webglSoftware;
  } else if (!ext || !renderer) {
    c.status = 'info';
    c.summary = X.webglHidden;
  } else {
    c.status = 'pass';
    c.summary = X.webglPass(os);
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 5. Automation

export function checkAutomation(): Check {
  const c: Check = { id: 'automation', title: X.titles.automation, status: 'pass', summary: '', details: [] };
  const found: string[] = [];
  const w = window as any;
  const wd = navigator.webdriver;
  c.details.push(['navigator.webdriver', String(wd)]);
  if (wd === true) found.push(X.autoWebdriver);
  if (/HeadlessChrome/.test(navigator.userAgent)) found.push(X.autoHeadlessUa);
  const brands: { brand: string }[] = (navigator as any).userAgentData?.brands || [];
  if (brands.some((b) => /headless/i.test(b.brand))) found.push(X.autoHeadlessBrand);
  const globals = ['__playwright__binding__', '__pwInitScripts', '_phantom', 'callPhantom', '__nightmare', 'domAutomation', 'domAutomationController', '__selenium_unwrapped', '__webdriver_evaluate', '__driver_evaluate', '_Selenium_IDE_Recorder'];
  for (const g of globals) if (g in w) found.push(`window.${g}`);
  try {
    for (const k of Object.keys(w)) if (/^cdc_|^\$cdc_/.test(k)) found.push(`window.${k} (chromedriver)`);
    for (const k of Object.keys(document)) if (/^\$?cdc_|^\$wdc_/.test(k)) found.push(`document.${k} (chromedriver)`);
  } catch { /* ignore */ }
  for (const a of ['webdriver', 'selenium', 'driver']) if (document.documentElement.getAttribute(a) !== null) found.push(X.autoHtmlAttr(a));
  if (found.length) {
    c.status = 'problem';
    c.details.push([X.found, found.join('; ')]);
    c.summary = X.autoProblem;
    return c;
  }
  // Chrome's user agent without window.chrome: old headless builds look like that.
  if (/Chrome\//.test(navigator.userAgent) && !/Edg\/|OPR\//.test(navigator.userAgent) && !w.chrome && osFromUa(navigator.userAgent) !== 'iOS') {
    c.status = 'warn';
    c.details.push(['window.chrome', X.missing]);
    c.summary = X.autoNoChrome;
    return c;
  }
  c.summary = X.autoPass;
  return c;
}

// ---------------------------------------------------------------------------------------------
// 6. User agent, platform, Client Hints

export async function checkUserAgent(): Promise<Check> {
  const c: Check = { id: 'useragent', title: X.titles.useragent, status: 'pass', summary: '', details: [] };
  const ua = navigator.userAgent;
  const os = osFromUa(ua);
  const plat = navigator.platform || '';
  c.details.push([X.userAgent, ua]);
  c.fp = `${ua}|${navigator.platform}`;
  c.details.push(['navigator.platform', plat || X.empty]);
  const issues: string[] = [];
  const platOk: Record<Os, RegExp> = {
    Windows: /^Win/, macOS: /^Mac/, Linux: /^Linux/, Android: /^Linux|^Android|^$/, iOS: /^iP(hone|ad|od)|^MacIntel/, ChromeOS: /^Linux/, unknown: /.*/,
  };
  if (plat && !platOk[os].test(plat)) issues.push(X.uaPlatform(os, plat));
  const uad = (navigator as any).userAgentData;
  if (uad) {
    const map: Record<string, Os> = { Windows: 'Windows', macOS: 'macOS', Linux: 'Linux', Android: 'Android', 'Chrome OS': 'ChromeOS', ChromeOS: 'ChromeOS' };
    const hintOs = map[uad.platform] || 'unknown';
    c.details.push([X.hintsPlatform, `${uad.platform || X.empty}${uad.mobile ? X.mobile : ''}`]);
    if (uad.platform && hintOs !== 'unknown' && os !== 'unknown' && hintOs !== os) issues.push(X.uaHintsOs(uad.platform, os));
    if (uad.mobile === true && (os === 'Windows' || os === 'macOS' || os === 'Linux' || os === 'ChromeOS')) issues.push(X.uaHintsMobile(os));
    if (uad.mobile === false && os === 'Android' && /Mobile/.test(ua)) issues.push(X.uaAndroidNotMobile);
    const major = chromeMajor(ua);
    const bm = (uad.brands || []).map((b: any) => Number(b.version)).filter((n: number) => n > 50);
    if (major && bm.length && !bm.includes(major)) issues.push(X.uaVersion(major, bm.join('/')));
    try {
      const hi = await uad.getHighEntropyValues(['platformVersion', 'architecture', 'bitness', 'fullVersionList']);
      if (hi.platformVersion) c.details.push([X.platformVersion, hi.platformVersion]);
      const full = (hi.fullVersionList || []).find((b: any) => /Chrom/.test(b.brand));
      if (full) c.details.push([X.fullVersion, `${full.brand} ${full.version}`]);
      if (full && major && Number(String(full.version).split('.')[0]) !== major) issues.push(X.uaFullVersion(String(full.version), major));
      if (os === 'Windows' && hi.architecture && !/x86|arm/.test(hi.architecture)) issues.push(X.uaArch(hi.architecture));
    } catch { /* not allowed here */ }
    if (!/Chrome\/|Chromium\/|Edg\/|OPR\//.test(ua)) issues.push(X.uaNotChromium);
  } else if (/Chrome\//.test(ua) && !/Edg\/|OPR\//.test(ua) && os !== 'iOS' && window.isSecureContext && chromeMajor(ua) >= 90) {
    issues.push(X.uaNoHints);
  }
  if (issues.length) {
    c.status = 'problem';
    c.details.push([X.mismatch, issues.join('; ')]);
    c.summary = X.uaProblem;
  } else {
    c.summary = X.uaPass(!!uad, os);
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 7. Screen and hardware

export function checkHardware(): Check {
  const c: Check = { id: 'hardware', title: X.titles.hardware, status: 'pass', summary: '', details: [] };
  const s = window.screen;
  const dpr = window.devicePixelRatio || 1;
  const cores = navigator.hardwareConcurrency;
  const mem = (navigator as any).deviceMemory as number | undefined;
  c.details.push([X.screen, X.screenValue(s.width, s.height, Math.round(dpr * 100) / 100, s.colorDepth)]);
  c.details.push([X.window, `${window.outerWidth}×${window.outerHeight}`]);
  c.details.push([X.cpuThreads, cores ? String(cores) : X.notReported]);
  if (mem !== undefined) c.details.push([X.deviceMemory, `${mem} GB`]);
  c.fp = `${s.width}x${s.height}x${dpr}x${s.colorDepth}|${cores}|${mem}`;
  const problems: string[] = [];
  const warns: string[] = [];
  if (!s.width || !s.height) problems.push(X.hwNoSize);
  if (s.availWidth > s.width || s.availHeight > s.height) problems.push(X.hwAvailLarger);
  // (No window-vs-screen check: a window spanning two monitors is legitimately larger than screen.)
  if (mem !== undefined && ![0.25, 0.5, 1, 2, 4, 8, 16, 32].includes(mem)) problems.push(X.hwMemory(mem));
  if (cores !== undefined && (cores < 1 || cores > 128)) warns.push(X.hwCpu(cores));
  const os = osFromUa(navigator.userAgent);
  if ((os === 'Android' || os === 'iOS') && Math.min(s.width, s.height) > 1100) warns.push(X.hwPhoneBig);
  if ((os === 'Windows' || os === 'macOS') && Math.max(s.width, s.height) < 640) warns.push(X.hwDesktopSmall);
  if (s.colorDepth && ![24, 30, 32, 48].includes(s.colorDepth)) warns.push(X.hwDepth(s.colorDepth));
  if (problems.length) {
    c.status = 'problem';
    c.details.push([X.found, problems.concat(warns).join('; ')]);
    c.summary = X.hwProblem;
  } else if (warns.length) {
    c.status = 'warn';
    c.details.push([X.found, warns.join('; ')]);
    c.summary = X.hwWarn;
  } else {
    c.summary = X.hwPass;
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 8. More surfaces (v2): each reads what any page can read, locally, and sends nothing.

const isChromium = () => /Chrome\/|Chromium\/|CriOS\//.test(navigator.userAgent) || !!(navigator as any).userAgentData;
const isMobileOs = (os: Os) => os === 'Android' || os === 'iOS';
const withTimeout = <T,>(p: Promise<T>, ms: number, fallback: T) =>
  Promise.race([p, new Promise<T>((res) => setTimeout(() => res(fallback), ms))]);
const fmtBytes = (b: number) => (b >= 1e9 ? `${(b / 1e9).toFixed(b >= 1e11 ? 0 : 1)} GB` : `${Math.round(b / 1e6)} MB`);

/** Cameras, microphones, speakers: counts only (labels are never shown). */
export async function checkMedia(): Promise<Check> {
  const c: Check = { id: 'media', title: X.titles.media, status: 'info', summary: '', details: [] };
  const md = navigator.mediaDevices;
  if (!md || !md.enumerateDevices) { c.summary = X.mediaNone; return c; }
  let list: MediaDeviceInfo[] = [];
  try { list = await withTimeout(md.enumerateDevices(), 3000, []); } catch { c.summary = X.mediaNone; return c; }
  const n = (k: string) => list.filter((d) => d.kind === k).length;
  const mic = n('audioinput'), cam = n('videoinput'), spk = n('audiooutput');
  const labels = list.some((d) => d.label);
  c.details.push([X.mics, String(mic)], [X.cams, String(cam)], [X.speakers, String(spk)]);
  c.details.push([X.deviceNames, labels ? X.namesVisible : X.namesHidden]);
  // Not part of the fingerprint ID: plugging in a headset would change it.
  if (labels) { c.summary = X.mediaLabels; return c; }
  if (!list.length) { c.summary = X.mediaZero; return c; }
  c.status = 'pass';
  c.summary = X.mediaPass(list.length);
  return c;
}

/** WebGL limits, extensions and shader precision, hashed. */
export async function checkWebGlParams(): Promise<Check> {
  const c: Check = { id: 'webglx', title: X.titles.webglx, status: 'info', summary: '', details: [] };
  let gl: WebGLRenderingContext | null = null;
  let gl2 = false;
  try {
    const cv = document.createElement('canvas');
    gl = cv.getContext('webgl') as WebGLRenderingContext | null;
    gl2 = !!document.createElement('canvas').getContext('webgl2');
  } catch { /* none */ }
  if (!gl) { c.summary = X.webglxNone; return c; }
  const g = gl;
  const P = ['MAX_TEXTURE_SIZE', 'MAX_CUBE_MAP_TEXTURE_SIZE', 'MAX_RENDERBUFFER_SIZE', 'MAX_VIEWPORT_DIMS', 'MAX_VERTEX_ATTRIBS',
    'MAX_VERTEX_UNIFORM_VECTORS', 'MAX_FRAGMENT_UNIFORM_VECTORS', 'MAX_VARYING_VECTORS', 'MAX_TEXTURE_IMAGE_UNITS',
    'MAX_VERTEX_TEXTURE_IMAGE_UNITS', 'MAX_COMBINED_TEXTURE_IMAGE_UNITS', 'ALIASED_LINE_WIDTH_RANGE', 'ALIASED_POINT_SIZE_RANGE',
    'RED_BITS', 'GREEN_BITS', 'BLUE_BITS', 'ALPHA_BITS', 'DEPTH_BITS', 'STENCIL_BITS', 'SHADING_LANGUAGE_VERSION', 'VERSION'];
  const val = (k: string) => { try { const v = g.getParameter((g as any)[k]); return v && typeof v === 'object' ? Array.from(v as ArrayLike<number>).join('x') : String(v); } catch { return ''; } };
  const vals = P.map(val);
  const prec: string[] = [];
  try {
    for (const sh of [g.VERTEX_SHADER, g.FRAGMENT_SHADER]) for (const t of [g.HIGH_FLOAT, g.MEDIUM_FLOAT, g.HIGH_INT]) {
      const f = g.getShaderPrecisionFormat(sh, t);
      if (f) prec.push(`${f.rangeMin},${f.rangeMax},${f.precision}`);
    }
  } catch { /* none */ }
  const exts = g.getSupportedExtensions() || [];
  const hash = short(await sha256([vals.join('|'), prec.join('|'), exts.join(','), gl2].join('#')));
  c.details.push([X.webgl2, gl2 ? X.yes : X.no]);
  c.details.push([X.extensions, String(exts.length)]);
  c.details.push([X.maxTexture, val('MAX_TEXTURE_SIZE')]);
  c.details.push([X.maxViewport, val('MAX_VIEWPORT_DIMS').replace('x', '×')]);
  c.details.push([X.shading, val('SHADING_LANGUAGE_VERSION')]);
  c.details.push([X.paramsHash, hash]);
  c.fp = hash;
  c.summary = X.webglxInfo(exts.length);
  return c;
}

async function renderAudio(): Promise<Float32Array | null> {
  const OAC: typeof OfflineAudioContext | undefined = (window as any).OfflineAudioContext || (window as any).webkitOfflineAudioContext;
  if (!OAC) return null;
  try {
    const ctx = new OAC(1, 5000, 44100);
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = 10000;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -50; comp.knee.value = 40; comp.ratio.value = 12; comp.attack.value = 0; comp.release.value = 0.25;
    osc.connect(comp); comp.connect(ctx.destination);
    osc.start(0);
    const buf = await withTimeout(ctx.startRendering(), 3000, null as unknown as AudioBuffer);
    return buf ? buf.getChannelData(0).slice(4500, 5000) : null;
  } catch {
    return null;
  }
}

/** The classic OfflineAudioContext fingerprint, rendered twice. */
export async function checkAudio(): Promise<Check> {
  const c: Check = { id: 'audio', title: X.titles.audio, status: 'info', summary: '', details: [] };
  const a = await renderAudio();
  if (!a) { c.summary = X.audioNone; return c; }
  const b = await renderAudio();
  const ha = short(await sha256(new Uint8Array(a.buffer.slice(0))));
  let sum = 0; for (const v of a) sum += Math.abs(v);
  c.details.push([X.audioHash, ha], [X.audioSum, sum.toFixed(6)]);
  c.fp = ha;
  if (b && b.some((v, i) => v !== a[i])) {
    c.details.push([X.secondReading, short(await sha256(new Uint8Array(b.buffer.slice(0))))]);
    c.status = 'warn';
    c.summary = X.audioNoise;
    return c;
  }
  c.summary = X.audioInfo;
  return c;
}

// Fonts common on Windows, macOS, Linux and Android, and with Microsoft Office. The site's own web fonts are left out.
const FONTS = ['Arial', 'Arial Black', 'Arial Narrow', 'Bahnschrift', 'Calibri', 'Calibri Light', 'Cambria', 'Cambria Math', 'Candara',
  'Comic Sans MS', 'Consolas', 'Constantia', 'Corbel', 'Courier New', 'Ebrima', 'Franklin Gothic Medium', 'Gabriola', 'Gadugi', 'Georgia',
  'Impact', 'Ink Free', 'Javanese Text', 'Leelawadee UI', 'Lucida Console', 'Lucida Sans Unicode', 'Malgun Gothic', 'Microsoft Himalaya',
  'Microsoft JhengHei', 'Microsoft Sans Serif', 'Microsoft YaHei', 'MS Gothic', 'MV Boli', 'Myanmar Text', 'Nirmala UI',
  'Palatino Linotype', 'Segoe Print', 'Segoe Script', 'Segoe UI', 'Segoe UI Emoji', 'Segoe UI Symbol', 'SimSun', 'Sitka Text', 'Sylfaen',
  'Tahoma', 'Times New Roman', 'Trebuchet MS', 'Verdana', 'Yu Gothic', 'Aptos', 'Century Gothic', 'Garamond', 'Book Antiqua',
  'Bookman Old Style', 'Rockwell', 'Gill Sans MT', 'Tw Cen MT', 'American Typewriter', 'Avenir', 'Avenir Next', 'Baskerville',
  'Chalkboard', 'Didot', 'Futura', 'Geneva', 'Gill Sans', 'Helvetica Neue', 'Hoefler Text', 'Lucida Grande', 'Menlo', 'Monaco',
  'Optima', 'Skia', 'Zapfino', 'Apple Color Emoji', 'PingFang SC', 'Hiragino Sans', 'DejaVu Sans', 'DejaVu Serif', 'Liberation Sans',
  'Liberation Mono', 'Noto Sans', 'Noto Color Emoji', 'Ubuntu', 'Cantarell', 'Roboto', 'Droid Sans'];
const CORE_FONTS: Partial<Record<Os, string[]>> = {
  Windows: ['Segoe UI', 'Calibri', 'Consolas', 'Tahoma'],
  macOS: ['Helvetica Neue', 'Menlo', 'Avenir', 'Lucida Grande'],
};

/** Which fonts from the list are installed, measured on a canvas (nothing is drawn on screen). */
export async function checkFonts(): Promise<Check> {
  const c: Check = { id: 'fonts', title: X.titles.fonts, status: 'info', summary: '', details: [] };
  let x: CanvasRenderingContext2D | null = null;
  try { x = document.createElement('canvas').getContext('2d'); } catch { /* none */ }
  if (!x) { c.summary = X.fontsNone; return c; }
  const ctx = x;
  const sample = 'mmmmmmmmmmlli1WQ@#&ÆŒ';
  const bases = ['monospace', 'sans-serif', 'serif'];
  const width = (f: string) => { ctx.font = `72px ${f}`; return ctx.measureText(sample).width; };
  const base = bases.map(width);
  const found = FONTS.filter((f) => bases.some((b, i) => width(`"${f}", ${b}`) !== base[i]));
  const hash = short(await sha256(found.join(',')));
  c.details.push([X.fontsDetected, X.fontsOf(found.length, FONTS.length)]);
  if (found.length) c.details.push([X.fontsSample, found.slice(0, 8).join(', ') + (found.length > 8 ? ', …' : '')]);
  c.details.push([X.fontsHash, hash]);
  c.fp = hash;
  const os = osFromUa(navigator.userAgent);
  const core = CORE_FONTS[os];
  if (core && found.length && found.length < FONTS.length && !core.some((f) => found.includes(f))) {
    c.status = 'warn';
    c.summary = X.fontsMissing(os);
    return c;
  }
  c.summary = X.fontsInfo(found.length);
  return c;
}

const gpuMaker = (s: string): string => {
  const l = s.toLowerCase();
  if (/nvidia|geforce|quadro|rtx/.test(l)) return 'NVIDIA';
  if (/\bamd\b|radeon|\bati\b/.test(l)) return 'AMD';
  if (/intel/.test(l)) return 'Intel';
  if (/apple/.test(l)) return 'Apple';
  if (/qualcomm|adreno/.test(l)) return 'Qualcomm';
  if (/\barm\b|mali/.test(l)) return 'ARM';
  return '';
};

/** The WebGPU adapter (if any), compared with the GPU WebGL named. Call after checkWebGl. */
export async function checkWebGpu(): Promise<Check> {
  const c: Check = { id: 'webgpu', title: X.titles.webgpu, status: 'info', summary: '', details: [] };
  const gpu = (navigator as any).gpu;
  if (!gpu || !window.isSecureContext) { c.summary = X.webgpuNone; return c; }
  let ad: any = null;
  try { ad = await withTimeout(gpu.requestAdapter(), 3000, null); } catch { /* none */ }
  if (!ad) { c.summary = X.webgpuNoAdapter; return c; }
  let info: any = ad.info;
  if (!info && ad.requestAdapterInfo) { try { info = await ad.requestAdapterInfo(); } catch { /* none */ } }
  info = info || {};
  c.details.push([X.gpuVendor, info.vendor || X.notReported]);
  c.details.push([X.gpuArch, info.architecture || X.notReported]);
  if (info.description) c.details.push([X.gpuDesc, info.description]);
  c.details.push([X.gpuFeatures, String(ad.features ? ad.features.size : 0)]);
  c.fp = `${info.vendor}|${info.architecture}|${ad.features ? ad.features.size : 0}`;
  const a = gpuMaker(`${info.vendor} ${info.description || ''}`);
  const b = gpuMaker(lastRenderer);
  if (a && b && a !== b) { c.status = 'warn'; c.summary = X.webgpuMismatch(a, b); }
  else if (a && b) { c.status = 'pass'; c.summary = X.webgpuPass; }
  else c.summary = X.webgpuInfo;
  return c;
}

/** Speech synthesis voices: counts only. */
export async function checkVoices(): Promise<Check> {
  const c: Check = { id: 'voices', title: X.titles.voices, status: 'info', summary: '', details: [] };
  const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined;
  if (!ss) { c.summary = X.voicesOff; return c; }
  let v = ss.getVoices();
  if (!v.length) {
    v = await withTimeout(new Promise<SpeechSynthesisVoice[]>((res) => { ss.addEventListener('voiceschanged', () => res(ss.getVoices()), { once: true }); }), 1500, []);
  }
  const local = v.filter((x) => x.localService).length;
  const def = v.find((x) => x.default);
  c.details.push([X.voicesTotal, String(v.length)], [X.voicesLocal, String(local)]);
  if (def) c.details.push([X.voicesDefault, def.lang]);
  c.fp = `${v.length}|${local}|${def?.lang || ''}`;
  if (!v.length) { c.summary = X.voicesNone; return c; }
  c.status = 'pass';
  c.summary = X.voicesInfo(v.length);
  return c;
}

/** navigator.plugins and mimeTypes against the PDF viewer flag. */
export function checkPlugins(): Check {
  const c: Check = { id: 'plugins', title: X.titles.plugins, status: 'pass', summary: '', details: [] };
  const p = navigator.plugins ? navigator.plugins.length : 0;
  const m = navigator.mimeTypes ? navigator.mimeTypes.length : 0;
  const pdf = (navigator as any).pdfViewerEnabled as boolean | undefined;
  c.details.push([X.pluginsLabel, String(p)], [X.mimeLabel, String(m)]);
  if (pdf !== undefined) c.details.push([X.pdfViewer, pdf ? X.on : X.off]);
  c.fp = `${p}|${m}|${pdf}`;
  const os = osFromUa(navigator.userAgent);
  if (pdf === true && p === 0 && !isMobileOs(os)) { c.status = 'warn'; c.summary = X.pluginsEmpty; return c; }
  if (pdf === false && p === 0 && !isMobileOs(os)) { c.status = 'info'; c.summary = X.pluginsOff; return c; }
  c.summary = X.pluginsPass;
  return c;
}

/** Headless and remote-control traits beyond navigator.webdriver. */
export async function checkHeadless(): Promise<Check> {
  const c: Check = { id: 'headless', title: X.titles.headless, status: 'pass', summary: '', details: [] };
  const problems: string[] = [];
  const warns: string[] = [];
  // Old headless Chrome: Notification.permission "denied" while the permissions API says "prompt".
  const N = (window as any).Notification;
  if (N && navigator.permissions) {
    try {
      const st = await withTimeout(navigator.permissions.query({ name: 'notifications' as PermissionName }), 1500, null as unknown as PermissionStatus);
      if (st) {
        c.details.push([X.notifPermission, `${N.permission} / ${st.state}`]);
        if (N.permission === 'denied' && st.state === 'prompt') problems.push(X.headlessPerm);
      }
    } catch { /* not allowed */ }
  }
  c.details.push([X.windowSize, `${window.outerWidth}×${window.outerHeight}`]);
  if (window.outerWidth === 0 && window.outerHeight === 0) problems.push(X.headlessZeroWin);
  if (navigator.languages && navigator.languages.length === 0) warns.push(X.headlessNoLangs);
  // A console reader (DevTools protocol's Runtime domain) serialises logged errors, which touches their stack.
  let cdp = false;
  try {
    const e = new Error('');
    Object.defineProperty(e, 'stack', { configurable: true, get() { cdp = true; return ''; } });
    console.debug(e);
  } catch { /* ignore */ }
  c.details.push([X.devtoolsProtocol, cdp ? X.detected : X.notDetected]);
  if (cdp) warns.push(X.headlessCdp);
  if (problems.length) {
    c.status = 'problem';
    c.details.push([X.found, problems.concat(warns).join('; ')]);
    c.summary = X.headlessProblem;
  } else if (warns.length) {
    c.status = 'warn';
    c.summary = cdp ? X.headlessCdpOnly : X.headlessProblem;
    if (!cdp) c.details.push([X.found, warns.join('; ')]);
  } else c.summary = X.headlessPass;
  return c;
}

const mq = (q: string) => { try { return window.matchMedia(q).matches; } catch { return false; } };

/** Colour gamut, HDR and the preferences CSS can read. */
export function checkDisplay(): Check {
  const c: Check = { id: 'display', title: X.titles.display, status: 'info', summary: '', details: [] };
  const gamut = mq('(color-gamut: rec2020)') ? 'rec2020' : mq('(color-gamut: p3)') ? 'P3' : mq('(color-gamut: srgb)') ? 'sRGB' : X.notReported;
  const hdr = mq('(dynamic-range: high)');
  const scheme = mq('(prefers-color-scheme: dark)') ? X.dark : X.light;
  const motion = mq('(prefers-reduced-motion: reduce)');
  const contrast = mq('(prefers-contrast: more)') ? X.more : mq('(prefers-contrast: less)') ? X.less : X.noPreference;
  const forced = mq('(forced-colors: active)');
  c.details.push([X.colorGamut, gamut], [X.hdr, hdr ? X.yes : X.no], [X.colorScheme, scheme], [X.reducedMotion, motion ? X.on : X.off],
    [X.contrast, contrast], [X.forcedColors, forced ? X.on : X.off]);
  // Only the hardware part: dark mode and other preferences can change during the day.
  c.fp = `${gamut}|${hdr}`;
  c.summary = X.displayInfo;
  return c;
}

/** Touch points and pointer type against the claimed device. */
export function checkInput(): Check {
  const c: Check = { id: 'input', title: X.titles.input, status: 'pass', summary: '', details: [] };
  const tp = navigator.maxTouchPoints || 0;
  const coarse = mq('(any-pointer: coarse)');
  const fine = mq('(any-pointer: fine)');
  const primary = mq('(pointer: coarse)') ? X.ptrTouch : mq('(pointer: fine)') ? X.ptrMouse : X.none;
  c.details.push([X.touchPoints, String(tp)], [X.pointer, primary], [X.hover, mq('(hover: hover)') ? X.yes : X.no]);
  c.fp = `${tp}|${coarse}|${fine}`;
  const os = osFromUa(navigator.userAgent);
  if (isMobileOs(os) && tp === 0) { c.status = 'problem'; c.summary = X.inputPhoneNoTouch; return c; }
  if (tp > 0 && !coarse && !('ontouchstart' in window)) { c.status = 'warn'; c.summary = X.inputFakeTouch; return c; }
  c.summary = X.inputPass(tp > 0);
  return c;
}

/** Battery API presence (the level is not read). */
export function checkBattery(): Check {
  const c: Check = { id: 'battery', title: X.titles.battery, status: 'pass', summary: '', details: [] };
  const has = 'getBattery' in navigator;
  c.details.push([X.batteryApi, has ? X.present : X.missing]);
  c.fp = String(has);
  if (has) c.summary = X.batteryPass;
  else if (isChromium() && osFromUa(navigator.userAgent) !== 'iOS') { c.status = 'info'; c.summary = X.batteryMissingChrome; }
  else c.summary = X.batteryNone;
  return c;
}

/** Do Not Track and Global Privacy Control. */
export function checkPrivacySignals(): Check {
  const c: Check = { id: 'dnt', title: X.titles.dnt, status: 'pass', summary: '', details: [] };
  const dnt = navigator.doNotTrack ?? (window as any).doNotTrack;
  const gpc = (navigator as any).globalPrivacyControl;
  const dntOn = dnt === '1' || dnt === 'yes';
  c.details.push(['Do Not Track', dntOn ? X.on : dnt == null || dnt === 'unspecified' ? X.notSet : X.off]);
  c.details.push(['Global Privacy Control', gpc === true ? X.on : gpc === undefined ? X.notSet : X.off]);
  c.fp = `${dnt}|${gpc}`;
  if (dntOn || gpc === true) { c.status = 'info'; c.summary = X.privacyOn; }
  else c.summary = X.privacyOff;
  return c;
}

/** navigator.cookieEnabled (reads the setting; sets no cookie). */
export function checkCookies(): Check {
  const c: Check = { id: 'cookies', title: X.titles.cookies, status: 'pass', summary: '', details: [] };
  const on = navigator.cookieEnabled;
  c.details.push([X.cookiesEnabled, on ? X.yes : X.no]);
  if (on) c.summary = X.cookiesPass;
  else { c.status = 'warn'; c.summary = X.cookiesOff; }
  return c;
}

/** The storage quota offered to sites (small quotas mark private windows). Writes nothing. */
export async function checkStorage(): Promise<Check> {
  const c: Check = { id: 'storage', title: X.titles.storage, status: 'info', summary: '', details: [] };
  const st = navigator.storage;
  if (!st || !st.estimate) { c.summary = X.storageNone; return c; }
  try {
    const e = await withTimeout(st.estimate(), 2000, {} as StorageEstimate);
    if (!e.quota) { c.summary = X.storageNone; return c; }
    c.details.push([X.storageQuota, fmtBytes(e.quota)], [X.storageUsage, fmtBytes(e.usage || 0)]);
    if (st.persisted) { try { c.details.push([X.persisted, (await st.persisted()) ? X.yes : X.no]); } catch { /* none */ } }
    if (e.quota < 200e6 && isChromium()) { c.summary = X.storageSmall(fmtBytes(e.quota)); return c; }
    c.status = 'pass';
    c.summary = X.storagePass(fmtBytes(e.quota));
  } catch { c.summary = X.storageNone; }
  return c;
}

// ---------------------------------------------------------------------------------------------
// Identity at a glance, and the fingerprint ID

export type Identity = { os: string; osVersion: string; arch: string; browser: string; version: string; fullVersion: string };

/** Operating system and browser, from Client Hints when there are any, else the user agent. */
export async function identity(): Promise<Identity> {
  const ua = navigator.userAgent;
  const os = osFromUa(ua);
  const id: Identity = { os: os === 'unknown' ? '' : os, osVersion: '', arch: '', browser: '', version: '', fullVersion: '' };
  const m = (re: RegExp) => (ua.match(re) || [])[1] || '';
  if (os === 'Windows') id.osVersion = m(/Windows NT ([\d.]+)/) === '10.0' ? '10' : '';
  else if (os === 'macOS') id.osVersion = m(/Mac OS X ([\d_]+)/).replace(/_/g, '.');
  else if (os === 'Android') id.osVersion = m(/Android ([\d.]+)/);
  else if (os === 'iOS') id.osVersion = m(/OS ([\d_]+) like/).replace(/_/g, '.');
  const pick = (name: string, re: RegExp) => { const v = m(re); if (v && !id.browser) { id.browser = name; id.fullVersion = v; } };
  pick('Edge', /Edg(?:A|iOS)?\/([\d.]+)/); pick('Opera', /OPR\/([\d.]+)/); pick('Samsung Internet', /SamsungBrowser\/([\d.]+)/);
  pick('Firefox', /(?:Firefox|FxiOS)\/([\d.]+)/); pick('Chrome', /(?:Chrome|CriOS)\/([\d.]+)/); pick('Safari', /Version\/([\d.]+).*Safari/);
  const uad = (navigator as any).userAgentData;
  if (uad) {
    try {
      const hi = await withTimeout(uad.getHighEntropyValues(['platformVersion', 'architecture', 'bitness', 'fullVersionList']), 1500, {} as any);
      if (os === 'Windows' && hi.platformVersion) id.osVersion = Number(String(hi.platformVersion).split('.')[0]) >= 13 ? '11' : '10';
      if (os === 'macOS' && hi.platformVersion) id.osVersion = hi.platformVersion;
      if (hi.architecture) id.arch = `${hi.architecture}${hi.bitness ? `-${hi.bitness}` : ''}`;
      const named = (hi.fullVersionList || []).find((b: any) => !/Not.?A.?Brand|^Chromium$/i.test(b.brand));
      if (named) { id.browser = named.brand.replace(/^Google /, '').replace(/^Microsoft /, ''); id.fullVersion = named.version; }
    } catch { /* not allowed */ }
  }
  id.version = id.fullVersion.split('.')[0];
  return id;
}

/** One hash over every check's stable surfaces (never the IP): the fingerprint ID, as 4 groups of 4. */
export async function fingerprintId(checks: Check[]): Promise<{ id: string; parts: number }> {
  const parts = checks.filter((c) => c.fp !== undefined).sort((a, b) => (a.id < b.id ? -1 : 1));
  const h = (await sha256(parts.map((c) => `${c.id}=${c.fp}`).join('\n'))).slice(0, 16).toUpperCase().padEnd(16, '0');
  return { id: h.match(/.{4}/g)!.join('-'), parts: parts.length };
}
