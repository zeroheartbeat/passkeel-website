// Checks the admin page's auth-key derivation against the Rust client's (`npm run test:admin`).
// The vector comes from passkeel-dev crates/pk-sync/tests/admin.rs
// (auth_key_test_vector_for_the_admin_page), which derives it with pk_sync::crypto.
import { deriveAuthKey } from './kdf.js';

const want = 'jadaMWdfy2w3Mw08EJccnAOc81vkBzP63cxPpTPpYko=';
const got = await deriveAuthKey('correct horse battery staple', 'cGFzc2tlZWwtdGVzdC1zYWx0IQ==', {
  alg: 'argon2id',
  mKib: 8 * 1024,
  t: 2,
  p: 1,
});
if (got !== want) {
  console.error(`admin auth key: got ${got}, want ${want} (the page would never sign in)`);
  process.exit(1);
}
console.log(`admin auth key matches the Rust client: ${got}`);
