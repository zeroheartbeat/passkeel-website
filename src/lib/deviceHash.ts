// Probabilistic device fingerprint + readable device profile for download / acquisition analytics.
// ---------------------------------------------------------------------------
// Two artifacts are produced client-side and cached in localStorage:
//   • d1_fp  — a 64-char SHA-256 hex over the device signals. A PSEUDONYMOUS DEVICE LABEL (not identity):
//              it survives cookie-clearing and incognito (unlike the random d1_vid), but it is
//              probabilistic and drifts over time (browser/driver updates; Safari/Brave randomize it).
//   • d1_fpd — a compact base64url(JSON) of the READABLE traits that compose the hash, so the admin
//              dashboard can show a fraud-dashboard-style device profile (screen, timezone, language,
//              GPU/renderer, CPU cores, touch) instead of only an opaque hash.
// Disclosed in the Privacy Policy. Everything is wrapped so a locked-down / private browser simply
// yields weaker-but-valid values (or empty strings), never an exception.
//
// The canvas text was changed from the Delta1 string on 4 Dec 2026 (owner): device labels computed after
// that differ from earlier ones and from other sites using the old string.
// NOTE: the exact string fed to the hash (see `signalString`) is intentionally frozen — changing it
// would make the same physical device hash differently before/after a deploy and break matching.

const KEY = 'd1_fp';
const PROFILE_KEY = 'd1_fpd';
const TS_KEY = 'd1_fp_ts';
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000; // recompute ~monthly (the signature drifts anyway)

function canvasHash(): string {
  try {
    const c = document.createElement('canvas');
    c.width = 240;
    c.height = 60;
    const ctx = c.getContext('2d');
    if (!ctx) return '';
    ctx.textBaseline = 'top';
    ctx.font = "14px 'Arial'";
    ctx.fillStyle = '#f60';
    ctx.fillRect(2, 2, 100, 20);
    ctx.fillStyle = '#069';
    ctx.fillText('PassKeel ⚓ fp 0123456789', 4, 4);
    ctx.fillStyle = 'rgba(102,0,51,0.7)';
    ctx.fillText('PassKeel ⚓ fp 0123456789', 6, 6);
    return c.toDataURL();
  } catch {
    return '';
  }
}

function webglInfo(): string {
  try {
    const c = document.createElement('canvas');
    const gl = (c.getContext('webgl') ||
      c.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    if (!gl) return '';
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const vendor = dbg
      ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL)
      : gl.getParameter(gl.VENDOR);
    const renderer = dbg
      ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)
      : gl.getParameter(gl.RENDERER);
    return String(vendor) + '~' + String(renderer);
  } catch {
    return '';
  }
}

interface Traits {
  ua: string;
  platform: string;
  langs: string;
  tz: string;
  screen: string;
  cores: string;
  mem: string;
  touch: string;
  canvas: string;
  gpu: string;
}

function collect(): Traits {
  const n = navigator as Navigator & { deviceMemory?: number };
  const s = screen as Screen;
  const langs = (n.languages && n.languages.length ? n.languages : [n.language || '']).join(',');
  let tz = '';
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    /* ignore */
  }
  return {
    ua: n.userAgent || '',
    platform: n.platform || '',
    langs,
    tz,
    screen: [s.width, s.height, s.colorDepth, window.devicePixelRatio].join('x'),
    cores: String(n.hardwareConcurrency || ''),
    mem: String(n.deviceMemory || ''),
    touch: String(n.maxTouchPoints || ''),
    canvas: canvasHash(),
    gpu: webglInfo(),
  };
}

// FROZEN: the exact order/content hashed. Do not change (would break cross-time device matching).
function signalString(t: Traits): string {
  return [t.ua, t.platform, t.langs, t.tz, t.screen, t.cores, t.mem, t.touch, t.canvas, t.gpu].join('|');
}

// Readable subset the admin shows, as compact base64url(JSON). Keys kept short to fit the GET beacon.
function profileB64(t: Traits): string {
  try {
    const json = JSON.stringify({ s: t.screen, tz: t.tz, l: t.langs, g: t.gpu, c: t.cores, t: t.touch });
    return btoa(unescape(encodeURIComponent(json)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  } catch {
    return '';
  }
}

async function sha256Hex(s: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** The cached device hash, or '' if not yet computed / unavailable. Synchronous — safe in click handlers. */
export function cachedDeviceHash(): string {
  try {
    return localStorage.getItem(KEY) || '';
  } catch {
    return '';
  }
}

/** The cached readable device profile (base64url JSON), or '' if unavailable. Synchronous. */
export function cachedDeviceProfile(): string {
  try {
    return localStorage.getItem(PROFILE_KEY) || '';
  } catch {
    return '';
  }
}

/**
 * Compute (or reuse) the device hash + readable profile, cache both, and mirror the hash to window.__d1fp.
 * Idempotent and cheap after the first call within MAX_AGE_MS. Never throws.
 */
export async function ensureDeviceHash(): Promise<string> {
  try {
    const cached = localStorage.getItem(KEY) || '';
    const ts = Number(localStorage.getItem(TS_KEY) || 0);
    if (cached && ts && Date.now() - ts < MAX_AGE_MS) {
      try {
        (window as Window & { __d1fp?: string }).__d1fp = cached;
      } catch {
        /* ignore */
      }
      // Backfill the readable profile for a device that was fingerprinted before profiles existed (or had
      // its profile cleared), so a returning browser still sends the decomposed traits. Cheap; never throws.
      try {
        if (!(localStorage.getItem(PROFILE_KEY) || '')) {
          localStorage.setItem(PROFILE_KEY, profileB64(collect()));
        }
      } catch {
        /* ignore */
      }
      return cached;
    }
  } catch {
    /* ignore — fall through and (re)compute */
  }

  let hash = '';
  let profile = '';
  try {
    const traits = collect();
    hash = await sha256Hex(signalString(traits));
    profile = profileB64(traits);
  } catch {
    hash = '';
  }

  if (hash) {
    try {
      localStorage.setItem(KEY, hash);
      localStorage.setItem(PROFILE_KEY, profile);
      localStorage.setItem(TS_KEY, String(Date.now()));
    } catch {
      /* private mode — fine, still return the value for this session */
    }
    try {
      (window as Window & { __d1fp?: string }).__d1fp = hash;
    } catch {
      /* ignore */
    }
  }
  return hash;
}
