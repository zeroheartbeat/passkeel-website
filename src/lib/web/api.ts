// The customer web session for passkeel.com/account (billing): sign in with the PassKeel
// account (the browser derives the same auth key the app sends; the password never leaves
// the page), then the billing routes of the PassKeel API (passkeel-dev server/src/billing.rs).
//
// - Not the admin session: its own token, kept in sessionStorage under 'pk-web-token' (gone
//   when the tab closes). The server ends it after 60 minutes idle or 12 hours.
// - API base: https://api.passkeel.com. A build can set PUBLIC_PK_API; a page served from
//   localhost also takes `?api=http://127.0.0.1:8765`. The public site never takes it from the
//   URL (a link must not send a password-derived key to another server).
// - The auth key comes from pk-web: the app's own Rust code as WebAssembly (D567), the same
//   module that makes a new account's keys on the sign-up form.
import { loadPkWeb } from './pkweb.js';
import { deriveAuthKey, webSession } from './account-core.js';

const DEFAULT_API = 'https://api.passkeel.com';
const TOKEN = 'pk-web-token';
const ME = 'pk-web-me';
const API_OVERRIDE = 'pk-web-api';

/** No answer at all (network, CORS, server down). */
export const UNREACHABLE = 'unreachable';
/** The server doesn't have this route yet (older server): billing isn't available. */
export const MISSING = 'not_available';
/** The session ended (401 on a signed-in call). */
export const ENDED = 'session_ended';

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
  const s = store();
  if (local()) {
    const q = new URLSearchParams(location.search).get('api');
    if (q && /^https?:\/\/[^/]+$/.test(q)) s?.setItem(API_OVERRIDE, q);
    const o = s?.getItem(API_OVERRIDE);
    if (o) return o;
  }
  const env = (import.meta.env.PUBLIC_PK_API as string | undefined) || '';
  return (env || DEFAULT_API).replace(/\/$/, '');
}

export function token(): string | null {
  return store()?.getItem(TOKEN) ?? null;
}

export interface Me {
  email: string;
  accountId: string;
  expiresAt: number;
}

export function cachedMe(): Me | null {
  try {
    const v = store()?.getItem(ME);
    return v ? (JSON.parse(v) as Me) : null;
  } catch {
    return null;
  }
}

export function signOutLocally(): void {
  store()?.removeItem(TOKEN);
  store()?.removeItem(ME);
}

/** An answer of the API that isn't 2xx: its error code and message. */
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

async function raw(method: string, path: string, body?: unknown, auth = true): Promise<Response> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers['content-type'] = 'application/json';
  const t = token();
  if (auth && t) headers.authorization = `Bearer ${t}`;
  let r: Response;
  try {
    r = await fetch(apiBase() + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: 'omit',
      cache: 'no-store',
    });
  } catch {
    throw new ApiError(0, UNREACHABLE, `Can't reach the PassKeel service right now. Try again in a minute.`);
  }
  if (r.ok) return r;
  let code = 'error';
  let message = `HTTP ${r.status}`;
  try {
    const j = await r.json();
    code = j.error || code;
    message = j.message || message;
  } catch {
    /* not JSON */
  }
  if (r.status === 404 && code === 'not_found' && message === 'not found') {
    throw new ApiError(404, MISSING, 'Billing on passkeel.com isn’t available yet.');
  }
  if (r.status === 401 && auth && t && code === 'unauthenticated') {
    signOutLocally();
    throw new ApiError(401, ENDED, 'Your session ended. Sign in again.');
  }
  if (r.status === 429) {
    const s = r.headers.get('retry-after');
    message = s ? `Too many attempts; try again in ${s} seconds.` : message;
  }
  throw new ApiError(r.status, code, message);
}

export async function get<T = any>(path: string): Promise<T> {
  return (await raw('GET', path)).json();
}

export async function post<T = any>(path: string, body: unknown = {}): Promise<T> {
  return (await raw('POST', path, body)).json();
}

/** GET /v1/plans (public). */
export async function plans(): Promise<any> {
  return (await raw('GET', '/v1/plans', undefined, false)).json();
}

/** Signs in: prelogin (KDF parameters), the auth key derived here, then the web session. */
export async function signIn(email: string, password: string, totp?: string): Promise<Me> {
  const pk = await loadPkWeb();
  const authKey = await wrap(() => deriveAuthKey(apiBase(), pk, email, password));
  return openSession(email, authKey, totp);
}

/** Opens the web session with an auth key already derived (right after sign-up, D567). */
export async function openSession(email: string, authKey: string, totp?: string): Promise<Me> {
  const s = await wrap(() => webSession(apiBase(), email, authKey, totp));
  store()?.setItem(TOKEN, s.token);
  const me: Me = { email: s.email || email, accountId: s.accountId, expiresAt: s.expiresAt };
  store()?.setItem(ME, JSON.stringify(me));
  remember();
  return me;
}

/** account-core.js errors as this module's ApiError (same codes and messages as raw()). */
export async function wrap<T>(f: () => Promise<T>): Promise<T> {
  try {
    return await f();
  } catch (x: any) {
    if (x && typeof x.status === 'number' && typeof x.code === 'string') {
      if (x.status === 0) throw new ApiError(0, UNREACHABLE, x.message);
      if (x.status === 404 && x.code === 'not_found') throw new ApiError(404, MISSING, 'This isn’t available on the server yet.');
      const m = x.status === 429 && x.retryAfter ? `Too many attempts; try again in ${x.retryAfter} seconds.` : x.message;
      throw new ApiError(x.status, x.code, m);
    }
    throw x;
  }
}

const KNOWN = 'pk-web-known';

/** This browser has signed in before: the account page opens on Sign in, not Create account. */
export function knownHere(): boolean {
  try {
    return window.localStorage.getItem(KNOWN) === '1';
  } catch {
    return false;
  }
}

function remember(): void {
  try {
    window.localStorage.setItem(KNOWN, '1');
  } catch {
    /* private mode */
  }
}

export async function signOut(): Promise<void> {
  try {
    if (token()) await raw('DELETE', '/v1/web/session', undefined);
  } catch {
    /* signed out locally anyway */
  }
  signOutLocally();
}
