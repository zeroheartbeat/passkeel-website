// The PassKeel API base for the public site's browser code (/pricing, /account, /thanks).
// Default https://api.passkeel.com; a build can set PUBLIC_PK_API; a page served from
// localhost also takes `?api=http://127.0.0.1:8765` (kept in sessionStorage for the tab).
// The public site never takes it from the URL.
const DEFAULT_API = 'https://api.passkeel.com';
const API_OVERRIDE = 'pk-web-api';

function local(): boolean {
  const h = location.hostname;
  return h === 'localhost' || h === '127.0.0.1' || h === '[::1]';
}

function store(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function apiBase(): string {
  if (local()) {
    const s = store();
    const q = new URLSearchParams(location.search).get('api');
    if (q && /^https?:\/\/[^/]+$/.test(q)) s?.setItem(API_OVERRIDE, q);
    const o = s?.getItem(API_OVERRIDE) ?? (q && /^https?:\/\/[^/]+$/.test(q) ? q : null);
    if (o) return o;
  }
  const env = (import.meta.env.PUBLIC_PK_API as string | undefined) || '';
  return (env || DEFAULT_API).replace(/\/$/, '');
}

/** GET <API>/v1/meta (public), or null when it can't be reached in 5 seconds. */
export async function meta(): Promise<Record<string, any> | null> {
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 5000);
    const r = await fetch(`${apiBase()}/v1/meta`, { signal: ctl.signal, credentials: 'omit', cache: 'no-store' });
    clearTimeout(timer);
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

/** Polar's customer portal from the API's answer: an https (or, locally, http) URL, else null. */
export function portalUrl(body: any): string | null {
  const u = body && typeof body.portalUrl === 'string' ? body.portalUrl : null;
  return u && /^https?:\/\//.test(u) ? u : null;
}
