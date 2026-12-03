// PassKeel's client-side auth key, exactly as the app derives it (passkeel-dev
// crates/pk-sync/src/crypto.rs: derive_master + password_keys):
//   master  = Argon2id(password as UTF-8, salt, m KiB, t, p, 32 bytes), version 0x13
//   authKey = HKDF-SHA256(ikm = master, no salt, info = "passkeel/auth/v1", 32 bytes)
// sent as standard base64. The password and the master key never leave the browser; the
// server keeps only its own Argon2id over the auth key. Plain JS (JSDoc types) so the Node
// check (kdf.check.mjs) runs the very same code as the page.
import { argon2id } from 'hash-wasm';

/** @param {string} s standard base64 */
export function unb64(s) {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** @param {Uint8Array} b */
export function b64(b) {
  let s = '';
  for (const x of b) s += String.fromCharCode(x);
  return btoa(s);
}

/**
 * @param {string} password
 * @param {string} saltB64 the account's salt from prelogin (base64)
 * @param {{alg: string, mKib: number, t: number, p: number}} kdf the account's KDF parameters from prelogin
 * @returns {Promise<string>} the auth key, base64
 */
export async function deriveAuthKey(password, saltB64, kdf) {
  if (kdf.alg !== 'argon2id') throw new Error(`unsupported KDF ${kdf.alg}`);
  const master = await argon2id({
    password,
    salt: unb64(saltB64),
    parallelism: kdf.p,
    iterations: kdf.t,
    memorySize: kdf.mKib,
    hashLength: 32,
    outputType: 'binary',
  });
  const ikm = await crypto.subtle.importKey('raw', master, 'HKDF', false, ['deriveBits']);
  master.fill(0);
  const bits = await crypto.subtle.deriveBits(
    { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: new TextEncoder().encode('passkeel/auth/v1') },
    ikm,
    256,
  );
  return b64(new Uint8Array(bits));
}
