// Browser fingerprint & leak check (passkeel.com/fingerprint-check; passkeel-dev DESIGN.md D610).
// Everything here runs in the visitor's browser. The only request to our server is the IP lookup
// (GET /v1/tools/ip, nothing stored or logged); the WebRTC check asks a public STUN server for the
// address, as video-call sites do. Nothing this page measures is sent anywhere.

import { apiBase } from './apiBase';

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
  const c: Check = { id: 'ip', title: 'IP address and network', status: 'na', summary: '', details: [] };
  if (!ip) {
    c.summary = 'We couldn’t reach the IP lookup, so the checks that need your IP’s location are skipped.';
    return c;
  }
  const place = [ip.city, ip.region, ip.countryName || ip.country].filter(Boolean).join(', ');
  c.details.push(['IP address', ip.ip]);
  if (place) c.details.push(['Location', place]);
  if (ip.asn || ip.org) c.details.push(['Network', [ip.asn ? `AS${ip.asn}` : '', ip.org || ''].filter(Boolean).join(' ')]);
  if (!ip.full || !ip.country) {
    c.status = 'info';
    c.summary = 'This is the address websites see. Its location isn’t available right now, so the location comparisons are skipped.';
    return c;
  }
  if (ip.datacenter === true) {
    c.status = 'warn';
    c.details.push(['Network type (hint)', 'Hosting, cloud or VPN provider']);
    c.summary = 'Your IP belongs to a hosting or cloud network. Many sites treat that as VPN or proxy traffic and look closer.';
  } else if (ip.datacenter === false) {
    c.status = 'pass';
    c.details.push(['Network type (hint)', 'Not a known hosting network']);
    c.summary = 'Your IP doesn’t belong to a known hosting network. That’s a hint, not proof of a home connection.';
  } else {
    c.status = 'info';
    c.summary = 'This is the address and location websites see.';
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 2. Time zone and language vs the IP

export function checkTimezone(ip: IpInfo | null): Check {
  const c: Check = { id: 'timezone', title: 'Time zone vs IP location', status: 'na', summary: '', details: [] };
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* none */ }
  const now = new Date();
  const own = tz ? offsetOf(tz, now) : null;
  const clock = -now.getTimezoneOffset();
  c.details.push(['Browser time zone', tz ? `${tz} (${fmtOffset(own)})` : 'not reported']);
  if (own !== null && own !== clock) {
    c.status = 'problem';
    c.details.push(['Clock offset', fmtOffset(clock)]);
    c.summary = 'Your browser’s time zone name and its clock disagree. Sites read both, and a half-changed time zone stands out.';
    return c;
  }
  if (!ip || !ip.timezone) {
    c.summary = 'The IP’s time zone isn’t known, so there is nothing to compare with.';
    return c;
  }
  const ipOff = offsetOf(ip.timezone, now);
  c.details.push(['Time zone of your IP', `${ip.timezone} (${fmtOffset(ipOff)})`]);
  const where = ip.countryName || ip.country;
  if (tz === ip.timezone || (own !== null && own === ipOff)) {
    c.status = 'pass';
    c.summary = `Your clock fits your IP’s location (${where}).`;
  } else if ((ip.timezones || []).includes(tz)) {
    c.status = 'warn';
    c.summary = `Your time zone is in ${where}, but not the one for your IP’s area. Fine if the location data is off; a hint for sites otherwise.`;
  } else {
    c.status = 'problem';
    c.summary = `Your clock says ${fmtOffset(own)}, but your IP is in ${where} (${fmtOffset(ipOff)}). Sites compare these to spot proxies and VPNs.`;
  }
  return c;
}

export function checkLanguage(ip: IpInfo | null): Check {
  const c: Check = { id: 'language', title: 'Language vs IP country', status: 'na', summary: '', details: [] };
  const langs = (navigator.languages && navigator.languages.length ? [...navigator.languages] : [navigator.language]).filter(Boolean);
  const prim = (l: string) => l.toLowerCase().split('-')[0];
  c.details.push(['Browser languages', langs.join(', ') || 'none']);
  let intl = '';
  try { intl = Intl.DateTimeFormat().resolvedOptions().locale; } catch { /* none */ }
  if (intl) c.details.push(['Formatting locale', intl]);
  if (langs[0] && navigator.language && langs[0].toLowerCase() !== navigator.language.toLowerCase()) {
    c.status = 'warn';
    c.summary = 'navigator.language and the first of navigator.languages differ. A real browser keeps them the same.';
    return c;
  }
  const common = ip?.languages || [];
  if (!ip || !ip.country || !common.length) {
    c.summary = 'The IP’s country isn’t known, so there is nothing to compare with.';
    return c;
  }
  const where = ip.countryName || ip.country;
  c.details.push([`Common in ${where}`, common.join(', ')]);
  const first = prim(langs[0] || '');
  if (common.includes(first)) {
    c.status = 'pass';
    c.summary = `Your browser language is common in ${where}.`;
  } else if (langs.some((l) => common.includes(prim(l)))) {
    c.status = 'pass';
    c.summary = `Your first language isn’t the local one, but a language of ${where} is in your list. That’s normal.`;
  } else if (first === 'en') {
    c.status = 'info';
    c.summary = `English isn’t a main language of ${where}, but people browse in English everywhere, so this says little on its own.`;
  } else {
    c.status = 'warn';
    c.summary = `None of your browser languages is common in ${where}. Not proof of anything, but sites can use it as a signal.`;
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 3. WebRTC

export async function checkWebRtc(ip: IpInfo | null): Promise<Check> {
  const c: Check = { id: 'webrtc', title: 'WebRTC leak', status: 'na', summary: '', details: [] };
  const PC: typeof RTCPeerConnection | undefined = (window as any).RTCPeerConnection;
  if (!PC) {
    c.status = 'info';
    c.summary = 'WebRTC is turned off in this browser, so it can’t leak anything. (A few sites notice that it’s missing.)';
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
    c.summary = 'WebRTC is present but refused to start here, so nothing leaked.';
    return c;
  }
  const uniq = [...new Map(cands.map((x) => [`${x.type} ${x.addr}`, x])).values()];
  const mdns = uniq.filter((x) => x.addr.endsWith('.local'));
  const publicIps = [...new Set(uniq.filter((x) => !x.addr.endsWith('.local') && !isPrivateIp(x.addr)).map((x) => x.addr))];
  const privateIps = [...new Set(uniq.filter((x) => !x.addr.endsWith('.local') && isPrivateIp(x.addr)).map((x) => x.addr))];
  c.details.push(['Public addresses seen', publicIps.join(', ') || 'none']);
  c.details.push(['Local addresses', privateIps.length ? privateIps.join(', ') : mdns.length ? `hidden (${mdns.length} mDNS name${mdns.length > 1 ? 's' : ''})` : 'none']);
  const httpIp = ip?.ip || '';
  const v6 = (a: string) => a.includes(':');
  const other = publicIps.filter((a) => a !== httpIp);
  if (other.length && httpIp) {
    const sameFamily = other.filter((a) => v6(a) === v6(httpIp));
    if (sameFamily.length) {
      c.status = 'problem';
      c.summary = `WebRTC revealed ${sameFamily[0]}, not the ${httpIp} websites see. If you use a proxy or VPN, that is a leak of your real address.`;
    } else {
      c.status = 'warn';
      c.summary = `WebRTC shows another public address (${other[0]}, ${v6(other[0]) ? 'IPv6' : 'IPv4'}). Behind a proxy or VPN, that may be your real connection.`;
    }
  } else if (other.length) {
    c.status = 'warn';
    c.summary = `WebRTC shows the public address ${other[0]}; we couldn’t compare it with your connection’s address.`;
  } else if (privateIps.length) {
    c.status = 'warn';
    c.summary = 'No public address leaked, but WebRTC shows your local network address. Modern browsers hide it behind an mDNS name.';
  } else if (publicIps.length) {
    c.status = 'pass';
    c.summary = 'WebRTC shows the same public address as your connection. No leak.';
  } else if (mdns.length) {
    c.status = 'pass';
    c.summary = 'WebRTC shows only hidden local names, no public address. No leak.';
  } else {
    c.status = 'pass';
    c.summary = 'WebRTC can’t make direct connections here (blocked or kept to the proxy), so no address leaks.';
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
  const c: Check = { id: 'canvas', title: 'Canvas fingerprint', status: 'info', summary: '', details: [] };
  const a = drawCanvas();
  const b = drawCanvas();
  if (!a || a.length < 200) {
    c.summary = 'Reading a canvas is blocked here. That protects you, though a blocked canvas is unusual in itself.';
    return c;
  }
  const ha = short(await sha256(a));
  c.details.push(['Canvas hash', ha]);
  if (b && b !== a) {
    const hb = short(await sha256(b));
    c.details.push(['Second reading', hb]);
    c.status = 'warn';
    c.summary = 'Two readings of the same drawing came out different: random noise on every read, which some sites detect.';
    return c;
  }
  c.summary = 'Every device draws slightly differently, so this hash is often unique. That’s normal and not a problem by itself; it matters when it’s the same across accounts that should look unrelated.';
  return c;
}

export async function checkWebGl(): Promise<Check> {
  const c: Check = { id: 'webgl', title: 'WebGL and GPU', status: 'info', summary: '', details: [] };
  let gl: WebGLRenderingContext | null = null;
  try {
    const cv = document.createElement('canvas');
    gl = (cv.getContext('webgl') || cv.getContext('experimental-webgl')) as WebGLRenderingContext | null;
  } catch { /* none */ }
  if (!gl) {
    c.summary = 'WebGL isn’t available here. Most real browsers have it, so its absence can stand out.';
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
  c.details.push(['GPU vendor', vendor || 'not reported']);
  c.details.push(['GPU renderer', renderer || 'not reported']);
  c.details.push(['WebGL hash', hash]);

  const os = osFromUa(navigator.userAgent);
  const r = renderer.toLowerCase();
  const apple = /apple (m\d|gpu)|apple,|metal/.test(r);
  const d3d = /direct3d|d3d1[01]/.test(r);
  const mobileGpu = /adreno|mali|powervr|xclipse|immortalis/.test(r);
  const desktopGpu = /geforce|quadro|rtx|radeon|intel\(r\)|intel, |iris|uhd graphics|hd graphics/.test(r);
  const software = /swiftshader|llvmpipe|softpipe|microsoft basic render|warp/.test(r);
  let mismatch = '';
  if (apple && (os === 'Windows' || os === 'Android' || os === 'Linux' || os === 'ChromeOS')) mismatch = `an Apple GPU with a ${os} user agent`;
  else if (d3d && os !== 'Windows' && os !== 'unknown') mismatch = `a Direct3D (Windows) renderer with a ${os} user agent`;
  else if (os === 'iOS' && renderer && !/apple/.test(r)) mismatch = 'a non-Apple GPU with an iPhone or iPad user agent';
  else if (os === 'Android' && desktopGpu) mismatch = 'a desktop GPU with an Android user agent';
  else if ((os === 'Windows' || os === 'macOS') && mobileGpu) mismatch = `a phone GPU with a ${os} user agent`;
  if (mismatch) {
    c.status = 'problem';
    c.summary = `The GPU doesn’t fit the system your browser claims: ${mismatch}. Real devices don’t look like this.`;
  } else if (software) {
    c.status = 'warn';
    c.summary = 'This is software rendering, common on servers and virtual machines and rare on real desktops and phones.';
  } else if (!ext || !renderer) {
    c.status = 'info';
    c.summary = 'Your browser hides the GPU name (some browsers do for privacy). Nothing to compare.';
  } else {
    c.status = 'pass';
    c.summary = `The GPU fits the system your browser claims (${os}). The hash itself is normal and often unique.`;
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 5. Automation

export function checkAutomation(): Check {
  const c: Check = { id: 'automation', title: 'Automation signs', status: 'pass', summary: '', details: [] };
  const found: string[] = [];
  const w = window as any;
  const wd = navigator.webdriver;
  c.details.push(['navigator.webdriver', String(wd)]);
  if (wd === true) found.push('navigator.webdriver is true');
  if (/HeadlessChrome/.test(navigator.userAgent)) found.push('the user agent says HeadlessChrome');
  const brands: { brand: string }[] = (navigator as any).userAgentData?.brands || [];
  if (brands.some((b) => /headless/i.test(b.brand))) found.push('a Headless brand in Client Hints');
  const globals = ['__playwright__binding__', '__pwInitScripts', '_phantom', 'callPhantom', '__nightmare', 'domAutomation', 'domAutomationController', '__selenium_unwrapped', '__webdriver_evaluate', '__driver_evaluate', '_Selenium_IDE_Recorder'];
  for (const g of globals) if (g in w) found.push(`window.${g}`);
  try {
    for (const k of Object.keys(w)) if (/^cdc_|^\$cdc_/.test(k)) found.push(`window.${k} (chromedriver)`);
    for (const k of Object.keys(document)) if (/^\$?cdc_|^\$wdc_/.test(k)) found.push(`document.${k} (chromedriver)`);
  } catch { /* ignore */ }
  for (const a of ['webdriver', 'selenium', 'driver']) if (document.documentElement.getAttribute(a) !== null) found.push(`<html ${a}> attribute`);
  if (found.length) {
    c.status = 'problem';
    c.details.push(['Found', found.join('; ')]);
    c.summary = 'This browser announces that it’s controlled by automation. Sites check this first.';
    return c;
  }
  // Chrome's user agent without window.chrome: old headless builds look like that.
  if (/Chrome\//.test(navigator.userAgent) && !/Edg\/|OPR\//.test(navigator.userAgent) && !w.chrome && osFromUa(navigator.userAgent) !== 'iOS') {
    c.status = 'warn';
    c.details.push(['window.chrome', 'missing']);
    c.summary = 'A Chrome user agent without the window.chrome object, which older headless browsers show.';
    return c;
  }
  c.summary = 'No signs of automation: navigator.webdriver is off and no driver traces were found.';
  return c;
}

// ---------------------------------------------------------------------------------------------
// 6. User agent, platform, Client Hints

export async function checkUserAgent(): Promise<Check> {
  const c: Check = { id: 'useragent', title: 'User agent and Client Hints', status: 'pass', summary: '', details: [] };
  const ua = navigator.userAgent;
  const os = osFromUa(ua);
  const plat = navigator.platform || '';
  c.details.push(['User agent', ua]);
  c.details.push(['navigator.platform', plat || 'empty']);
  const issues: string[] = [];
  const platOk: Record<Os, RegExp> = {
    Windows: /^Win/, macOS: /^Mac/, Linux: /^Linux/, Android: /^Linux|^Android|^$/, iOS: /^iP(hone|ad|od)|^MacIntel/, ChromeOS: /^Linux/, unknown: /.*/,
  };
  if (plat && !platOk[os].test(plat)) issues.push(`the user agent says ${os}, navigator.platform says ${plat}`);
  const uad = (navigator as any).userAgentData;
  if (uad) {
    const map: Record<string, Os> = { Windows: 'Windows', macOS: 'macOS', Linux: 'Linux', Android: 'Android', 'Chrome OS': 'ChromeOS', ChromeOS: 'ChromeOS' };
    const hintOs = map[uad.platform] || 'unknown';
    c.details.push(['Client Hints platform', `${uad.platform || 'empty'}${uad.mobile ? ' (mobile)' : ''}`]);
    if (uad.platform && hintOs !== 'unknown' && os !== 'unknown' && hintOs !== os) issues.push(`Client Hints say ${uad.platform}, the user agent says ${os}`);
    if (uad.mobile === true && (os === 'Windows' || os === 'macOS' || os === 'Linux' || os === 'ChromeOS')) issues.push(`Client Hints say mobile, the user agent says ${os}`);
    if (uad.mobile === false && os === 'Android' && /Mobile/.test(ua)) issues.push('the user agent says Android phone, Client Hints say not mobile');
    const major = chromeMajor(ua);
    const bm = (uad.brands || []).map((b: any) => Number(b.version)).filter((n: number) => n > 50);
    if (major && bm.length && !bm.includes(major)) issues.push(`the user agent says version ${major}, Client Hints say ${bm.join('/')}`);
    try {
      const hi = await uad.getHighEntropyValues(['platformVersion', 'architecture', 'bitness', 'fullVersionList']);
      if (hi.platformVersion) c.details.push(['Platform version', hi.platformVersion]);
      const full = (hi.fullVersionList || []).find((b: any) => /Chrom/.test(b.brand));
      if (full) c.details.push(['Full version', `${full.brand} ${full.version}`]);
      if (full && major && Number(String(full.version).split('.')[0]) !== major) issues.push(`the full version (${full.version}) doesn’t match the user agent (${major})`);
      if (os === 'Windows' && hi.architecture && !/x86|arm/.test(hi.architecture)) issues.push(`architecture ${hi.architecture} on Windows`);
    } catch { /* not allowed here */ }
    if (!/Chrome\/|Chromium\/|Edg\/|OPR\//.test(ua)) issues.push('Client Hints exist, but the user agent isn’t a Chromium browser');
  } else if (/Chrome\//.test(ua) && !/Edg\/|OPR\//.test(ua) && os !== 'iOS' && window.isSecureContext && chromeMajor(ua) >= 90) {
    issues.push('a Chrome user agent without Client Hints (navigator.userAgentData)');
  }
  if (issues.length) {
    c.status = 'problem';
    c.details.push(['Mismatch', issues.join('; ')]);
    c.summary = 'Your browser describes itself in two ways that don’t match. Real browsers are consistent.';
  } else {
    c.summary = `Your user agent, platform${uad ? ' and Client Hints' : ''} agree (${os}).`;
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 7. Screen and hardware

export function checkHardware(): Check {
  const c: Check = { id: 'hardware', title: 'Screen and hardware', status: 'pass', summary: '', details: [] };
  const s = window.screen;
  const dpr = window.devicePixelRatio || 1;
  const cores = navigator.hardwareConcurrency;
  const mem = (navigator as any).deviceMemory as number | undefined;
  c.details.push(['Screen', `${s.width}×${s.height} at ${Math.round(dpr * 100) / 100}×, ${s.colorDepth}-bit`]);
  c.details.push(['Window', `${window.outerWidth}×${window.outerHeight}`]);
  c.details.push(['CPU threads', cores ? String(cores) : 'not reported']);
  if (mem !== undefined) c.details.push(['Device memory', `${mem} GB`]);
  const problems: string[] = [];
  const warns: string[] = [];
  if (!s.width || !s.height) problems.push('the screen has no size (headless browsers look like this)');
  if (s.availWidth > s.width || s.availHeight > s.height) problems.push('the usable screen area is larger than the screen');
  // (No window-vs-screen check: a window spanning two monitors is legitimately larger than screen.)
  if (mem !== undefined && ![0.25, 0.5, 1, 2, 4, 8, 16, 32].includes(mem)) problems.push(`device memory ${mem} GB isn’t a value browsers report`);
  if (cores !== undefined && (cores < 1 || cores > 128)) warns.push(`${cores} CPU threads is unusual`);
  const os = osFromUa(navigator.userAgent);
  if ((os === 'Android' || os === 'iOS') && Math.min(s.width, s.height) > 1100) warns.push('a phone user agent with a desktop-sized screen');
  if ((os === 'Windows' || os === 'macOS') && Math.max(s.width, s.height) < 640) warns.push('a desktop user agent with a phone-sized screen');
  if (s.colorDepth && ![24, 30, 32, 48].includes(s.colorDepth)) warns.push(`a ${s.colorDepth}-bit screen is unusual`);
  if (problems.length) {
    c.status = 'problem';
    c.details.push(['Found', problems.concat(warns).join('; ')]);
    c.summary = 'Some screen or hardware values are impossible on a real device.';
  } else if (warns.length) {
    c.status = 'warn';
    c.details.push(['Found', warns.join('; ')]);
    c.summary = 'Some screen or hardware values are unusual for the device your browser claims.';
  } else {
    c.summary = 'Screen size, pixel ratio, CPU threads and memory form a normal combination.';
  }
  return c;
}
