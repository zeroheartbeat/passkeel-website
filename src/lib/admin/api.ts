// The admin API client (passkeel-dev server/src/admin.rs; DESIGN.md D548).
//
// - API base: https://api.passkeel.com. A build can set PUBLIC_PK_ADMIN_API; a page served
//   from localhost also takes `?api=http://127.0.0.1:8765` (kept for the tab). The public
//   site never takes it from the URL: a link must not be able to send an admin's
//   password-derived key to another server.
// - The admin token lives in sessionStorage only (gone when the tab closes). Any 401 signs
//   out and goes to the login page.
import { deriveAuthKey } from './kdf.js';

const DEFAULT_API = 'https://api.passkeel.com';
/** Where the admin pages are: `/admin`, under Astro's base on the github.io preview. */
export const ADMIN = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/admin`;
const TOKEN = 'pk-admin-token';
const ME = 'pk-admin-me';
const API_OVERRIDE = 'pk-admin-api';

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
  const env = (import.meta.env.PUBLIC_PK_ADMIN_API as string | undefined) || '';
  return (env || DEFAULT_API).replace(/\/$/, '');
}

export function token(): string | null {
  return store()?.getItem(TOKEN) ?? null;
}

export interface Me {
  email: string;
  accountId: string;
  expiresAt: number;
  idleMinutes: number;
  plans: { id: string; name: string; public: boolean; maxProfiles: number }[];
  defaultPlan: string;
  reportCategories: string[];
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

/** The API answered 404 to an admin route: the admin API is off on that server. */
export const OFF = 'admin_off';
/** No answer at all (network, CORS, server down). */
export const UNREACHABLE = 'unreachable';

export function loginUrl(): string {
  const next = location.pathname + location.search;
  return `${ADMIN}/login?next=${encodeURIComponent(next)}`;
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
    throw new ApiError(0, UNREACHABLE, `Can't reach the PassKeel API at ${apiBase()}.`);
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
  if (r.status === 404 && path.startsWith('/v1/admin/') && code === 'not_found' && message === 'not found') {
    throw new ApiError(404, OFF, 'The admin API is off on this server (no admin list is set).');
  }
  if (r.status === 401 && auth && path !== '/v1/admin/session') {
    signOutLocally();
    location.href = loginUrl() + '&expired=1';
    // The page is leaving; never resolve.
    await new Promise(() => {});
  }
  if (r.status === 429) {
    const s = r.headers.get('retry-after');
    message = s ? `Too many requests; try again in ${s} s.` : message;
  }
  throw new ApiError(r.status, code, message);
}

export async function get<T = any>(path: string): Promise<T> {
  return (await raw('GET', path)).json();
}

export async function post<T = any>(path: string, body: unknown = {}): Promise<T> {
  return (await raw('POST', path, body)).json();
}

/** PATCH / PUT / DELETE; an empty answer (204) resolves to null. */
async function send<T>(method: string, path: string, body?: unknown): Promise<T> {
  const r = await raw(method, path, body);
  const t = await r.text();
  return (t ? JSON.parse(t) : null) as T;
}
export const patch = <T = any>(path: string, body: unknown) => send<T>('PATCH', path, body);
export const put = <T = any>(path: string, body: unknown) => send<T>('PUT', path, body);
export const del = <T = any>(path: string) => send<T>('DELETE', path);

/** A POST whose answer is a file: saves it under the server's name. */
export async function download(path: string, body: unknown, fallbackName: string): Promise<string> {
  const r = await raw('POST', path, body);
  const cd = r.headers.get('content-disposition') || '';
  const name = /filename="([^"]+)"/.exec(cd)?.[1] || fallbackName;
  const blob = await r.blob();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
  return name;
}

/** Signs in: prelogin (KDF parameters), the auth key derived here, then the admin session. */
export async function signIn(email: string, password: string, totp: string): Promise<Me> {
  // Is the admin API on? (401 = on; 404 = off.) Before any key derivation: an off
  // server's prelogin is closed to browsers and would read as "not reachable".
  try {
    await raw('GET', '/v1/admin/session', undefined, false);
  } catch (e) {
    if (!(e instanceof ApiError && e.status === 401)) throw e;
  }
  const pre = await (await raw('POST', '/v1/auth/prelogin', { email }, false)).json();
  const authKey = await deriveAuthKey(password, pre.salt, pre.kdf);
  const s = await (await raw('POST', '/v1/admin/session', { email, authKey, totp }, false)).json();
  store()?.setItem(TOKEN, s.token);
  const me = await get<Me>('/v1/admin/session');
  store()?.setItem(ME, JSON.stringify(me));
  return me;
}

export async function signOut(): Promise<void> {
  try {
    if (token()) await raw('DELETE', '/v1/admin/session', undefined);
  } catch {
    /* signed out locally anyway */
  }
  signOutLocally();
}

/** Pages call this first: no token → the login page. */
export function requireSession(): boolean {
  apiBase(); // keeps a local ?api= override across the redirect
  if (!token()) {
    location.replace(loginUrl());
    return false;
  }
  return true;
}
