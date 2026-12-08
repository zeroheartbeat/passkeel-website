// Browser fingerprint & leak check (passkeel.com/fingerprint-check; passkeel-dev DESIGN.md D610).
// Everything here runs in the visitor's browser. The only request to our server is the IP lookup
// (GET /v1/tools/ip, nothing stored or logged); the WebRTC check asks a public STUN server for the
// address, as video-call sites do. Nothing this page measures is sent anywhere.

import { apiBase } from './apiBase';
import EN, { type FpClientStrings } from '../i18n/pages/fingerprint-check/client-en';

/** The words of the results, in the page's language (src/i18n/pages/fingerprint-check/client-<locale>.ts). */
let X: FpClientStrings['check'] = EN.check;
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
  if (own !== null && own !== clock) {
    c.status = 'problem';
    c.details.push([X.clockOffset, fmtOffset(clock)]);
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
