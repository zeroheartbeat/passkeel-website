// Checks the pk-web WebAssembly this site serves against the Rust client (`npm run test:pkweb`):
// the same auth-key vector as the admin page's check (passkeel-dev crates/pk-sync/tests/admin.rs),
// and a sign-up key set that signs in with its own salt.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { loadPkWeb, manifest } from './pkweb.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const bytes = readFileSync(join(root, 'public', manifest.wasm));
const { createHash } = await import('node:crypto');
const sri = 'sha384-' + createHash('sha384').update(bytes).digest('base64');
if (sri !== manifest.integrity) {
  console.error(`pk-web: ${manifest.wasm} doesn't match the manifest's integrity (${sri} != ${manifest.integrity})`);
  process.exit(1);
}
const pk = await loadPkWeb({ bytes });
const kdf = JSON.stringify({ alg: 'argon2id', mKib: 8 * 1024, t: 2, p: 1 });
const want = 'jadaMWdfy2w3Mw08EJccnAOc81vkBzP63cxPpTPpYko=';
const got = pk.authKey('correct horse battery staple', 'cGFzc2tlZWwtdGVzdC1zYWx0IQ==', kdf);
if (got !== want) {
  console.error(`pk-web auth key: got ${got}, want ${want}`);
  process.exit(1);
}
const k = JSON.parse(pk.signupKeys('correct horse battery staple', kdf, ''));
if (pk.authKey('correct horse battery staple', k.salt, kdf) !== k.authKey) {
  console.error('pk-web: a new account does not sign in with its own salt');
  process.exit(1);
}
console.log(`pk-web ${manifest.version} matches the Rust client (${bytes.length} bytes, ${manifest.integrity})`);
