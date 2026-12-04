#!/usr/bin/env node
// The website's account code path, from Node (passkeel-dev DESIGN.md D567): the same
// src/lib/web/account-core.js and pk-web WebAssembly the account page runs. Used by
// passkeel-dev's interop test (crates/pk-sync/tests/web_signup.rs) and by hand:
//
//   node scripts/web-account.mjs signup --api http://127.0.0.1:8765 --email a@b.com --password '...' [--plan solo --interval month]
//   node scripts/web-account.mjs verify --api ... --token <token from the e-mail link>
//   node scripts/web-account.mjs status --api ... --status-key <key>
//   node scripts/web-account.mjs signin --api ... --email ... --password '...'
//
// Prints one JSON line; exit 1 with {"error","message"} on failure.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { loadPkWeb, manifest } from '../src/lib/web/pkweb.js';
import { createAccount, deriveAuthKey, newStatusKey, signupConfirmed, verifyEmail, webSession } from '../src/lib/web/account-core.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [cmd, ...rest] = process.argv.slice(2);
/** @type {Record<string, string>} */
const a = {};
for (let i = 0; i < rest.length; i += 2) a[rest[i].replace(/^--/, '')] = rest[i + 1];

async function main() {
  const api = (a.api || 'http://127.0.0.1:8765').replace(/\/$/, '');
  const pk = await loadPkWeb({ bytes: readFileSync(join(root, 'public', manifest.wasm)) });
  switch (cmd) {
    case 'signup': {
      const statusKey = a['status-key'] || newStatusKey();
      const r = await createAccount({ api, pk, email: a.email, password: a.password, statusKey, plan: a.plan, interval: a.interval });
      return { ...r, statusKey, wasm: manifest.version };
    }
    case 'verify':
      return verifyEmail(api, a.token);
    case 'status':
      return { confirmed: await signupConfirmed(api, a['status-key']) };
    case 'signin': {
      const authKey = await deriveAuthKey(api, pk, a.email, a.password);
      const s = await webSession(api, a.email, authKey, a.totp);
      return { token: s.token, accountId: s.accountId, email: s.email };
    }
    default:
      throw Object.assign(new Error(`unknown command ${cmd}`), { code: 'usage' });
  }
}

try {
  console.log(JSON.stringify(await main()));
} catch (e) {
  console.log(JSON.stringify({ error: e.code || 'error', message: e.message, status: e.status }));
  process.exit(1);
}
