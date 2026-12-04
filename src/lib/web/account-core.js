// Creating and signing in to a PassKeel account from passkeel.com (passkeel-dev DESIGN.md
// D567, D559). Framework-free, plain JS: the account page (src/pages/account.astro, through
// api.ts) and the Node interop check (scripts/web-account.mjs) run this same code.
//
// Sign-up makes the account's keys in this browser with the app's own code (pk-web, i.e.
// pk-crypto as WebAssembly): a random account key, wrapped by a key derived from the
// password (Argon2id + HKDF), an X25519 key pair for teams, and the escrow copy for
// "Forgot password". The password and the account key never leave the page; the server
// gets the same fields the app sends (POST /v1/auth/register).

/** An API answer that isn't 2xx (or no answer: status 0, code 'unreachable'). */
export class SiteApiError extends Error {
  /** @param {number} status @param {string} code @param {string} message @param {string | null} [retryAfter] */
  constructor(status, code, message, retryAfter = null) {
    super(message);
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
  }
}

/**
 * One JSON call to the PassKeel API. No cookies; a bearer token when given.
 * @param {string} api the API origin
 * @param {string} method
 * @param {string} path
 * @param {unknown} [body]
 * @param {string | null} [token]
 * @returns {Promise<{status: number, json: any}>}
 */
export async function call(api, method, path, body, token) {
  /** @type {Record<string, string>} */
  const headers = {};
  if (body !== undefined) headers['content-type'] = 'application/json';
  if (token) headers.authorization = `Bearer ${token}`;
  let r;
  try {
    r = await fetch(api + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: 'omit',
      cache: 'no-store',
    });
  } catch {
    throw new SiteApiError(0, 'unreachable', 'Can’t reach the PassKeel service right now. Try again in a minute.');
  }
  let json = null;
  try {
    json = await r.json();
  } catch {
    /* not JSON */
  }
  if (!r.ok) {
    throw new SiteApiError(r.status, json?.error || 'error', json?.message || `HTTP ${r.status}`, r.headers.get('retry-after'));
  }
  return { status: r.status, json };
}

/** A random key for `POST /v1/auth/signup-status` (D470), base64url. */
export function newStatusKey() {
  const b = new Uint8Array(24);
  crypto.getRandomValues(b);
  let s = '';
  for (const x of b) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * What the sign-up form checks before it sends anything (the app's rules).
 * @param {any} pk the loaded pk-web module
 * @param {string} email
 * @param {string} password
 * @returns {{ strength: any, emailProblem: {code: string, message: string} | null }}
 */
export function checkSignup(pk, email, password) {
  const strength = JSON.parse(pk.passwordStrength(password, email));
  const p = email.includes('@') ? pk.emailProblem(email) : '';
  return { strength, emailProblem: p ? JSON.parse(p) : null };
}

/**
 * Makes a new account's keys and the `POST /v1/auth/register` body. Nothing is sent but
 * `GET /v1/meta` (the server's escrow key, D469: with it "Forgot password" can restore the
 * account). `authKey` is kept by the page so it can open a web session once the address is
 * confirmed, without running Argon2id again; "Resend e-mail" sends the same body, so
 * whichever link is opened, the account has these keys.
 * @param {{ api: string, pk: any, email: string, password: string, statusKey: string, plan?: string, interval?: string }} o
 * @returns {Promise<{ body: Record<string, any>, authKey: string }>}
 */
export async function prepareSignup(o) {
  const email = o.email.trim().toLowerCase();
  const { strength, emailProblem } = checkSignup(o.pk, email, o.password);
  if (emailProblem) throw new SiteApiError(400, emailProblem.code, emailProblem.message);
  if (!strength.acceptable) throw new SiteApiError(400, 'weak_password', 'Choose a stronger password.');
  const meta = (await call(o.api, 'GET', '/v1/meta')).json || {};
  const keys = JSON.parse(o.pk.signupKeys(o.password, o.pk.defaultKdf(), meta.escrowPublicKey || ''));
  /** @type {Record<string, any>} */
  const body = {
    email,
    kdf: keys.kdf,
    salt: keys.salt,
    authKey: keys.authKey,
    accountKeys: keys.accountKeys,
    acceptAup: true,
    // Required by the API; a web sign-up enrols no device (the first app sign-in does).
    device: { name: 'passkeel.com', platform: 'web', os: '', gpuVendor: '' },
    statusKey: o.statusKey,
    site: {},
  };
  if (keys.escrow) body.escrow = keys.escrow;
  if (o.plan) body.site.plan = o.plan;
  if (o.plan && o.interval) body.site.interval = o.interval;
  return { body, authKey: keys.authKey };
}

/**
 * Sends a sign-up: `verification_sent` (the e-mail link must be opened; then
 * `signupConfirmed` turns true) or `created` (a server without e-mail verification).
 * @param {string} api @param {Record<string, any>} body
 * @returns {Promise<string>}
 */
export async function sendSignup(api, body) {
  const r = await call(api, 'POST', '/v1/auth/register', body);
  return r.json?.status || (r.status === 201 ? 'created' : 'verification_sent');
}

/**
 * Both steps: makes the keys and sends the sign-up.
 * @param {{ api: string, pk: any, email: string, password: string, statusKey: string, plan?: string, interval?: string }} o
 * @returns {Promise<{ status: string, authKey: string }>}
 */
export async function createAccount(o) {
  const { body, authKey } = await prepareSignup(o);
  return { status: await sendSignup(o.api, body), authKey };
}

/**
 * Whether the e-mail link of the sign-up made with `statusKey` was opened.
 * @param {string} api @param {string} statusKey
 * @returns {Promise<boolean>}
 */
export async function signupConfirmed(api, statusKey) {
  const r = await call(api, 'POST', '/v1/auth/signup-status', { statusKey });
  return r.json?.status === 'confirmed';
}

/**
 * Confirms an address with the token from the e-mail link: `{ok, email, alreadyVerified}`.
 * @param {string} api @param {string} token
 */
export async function verifyEmail(api, token) {
  return (await call(api, 'POST', '/v1/auth/verify-email', { token })).json;
}

/**
 * The auth key for a sign-in: prelogin's salt and KDF parameters, then the app's derivation.
 * @param {string} api @param {any} pk @param {string} email @param {string} password
 * @returns {Promise<string>}
 */
export async function deriveAuthKey(api, pk, email, password) {
  const pre = (await call(api, 'POST', '/v1/auth/prelogin', { email })).json;
  return pk.authKey(password, pre.salt, JSON.stringify(pre.kdf));
}

/**
 * Opens a billing web session (D559): `{token, email, accountId, expiresAt, idleMinutes}`.
 * @param {string} api @param {string} email @param {string} authKey @param {string} [totp]
 */
export async function webSession(api, email, authKey, totp) {
  /** @type {Record<string, string>} */
  const body = { email, authKey };
  if (totp) body.totp = totp;
  return (await call(api, 'POST', '/v1/web/session', body)).json;
}
