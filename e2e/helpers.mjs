// Shared helpers of the e2e specs: a local pk-server (PK_SERVER_BIN, default
// ../passkeel-dev/target/debug/pk-server[.exe]) with the folder mailer, a fake Polar, Polar
// webhooks signed like Standard Webhooks, and reading the mail the server wrote.
import { spawn, spawnSync } from 'node:child_process';
import { createHmac, randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const SITE = `http://localhost:${process.env.PK_E2E_PORT || 4329}`; // same port as playwright.config.mjs
export const BIN = process.env.PK_SERVER_BIN || join(here, '..', '..', 'passkeel-dev', 'target', 'debug', process.platform === 'win32' ? 'pk-server.exe' : 'pk-server');
export const HAVE_SERVER = existsSync(BIN);
export const PORTAL = 'https://polar.test/acme/portal';

export async function freePort() {
  return new Promise((res) => {
    const s = createServer();
    s.listen(0, '127.0.0.1', () => {
      const p = s.address().port;
      s.close(() => res(p));
    });
  });
}

/** The fake Polar: `POST /v1/checkouts/` answers 201 with a checkout that returns straight to
 *  the site's /thanks page. Every request is recorded in `reqs`. */
export async function startFakePolar() {
  const reqs = [];
  let n = 0;
  const srv = createServer((req, res) => {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      let json = null;
      try { json = JSON.parse(body); } catch { /* none */ }
      reqs.push({ method: req.method, path: req.url, body: json });
      res.setHeader('content-type', 'application/json');
      if (req.method === 'POST' && req.url === '/v1/checkouts/') {
        n += 1;
        res.statusCode = 201;
        res.end(JSON.stringify({ id: `chk_${n}`, url: `${SITE}/thanks?checkout_id=chk_${n}`, status: 'open' }));
      } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ detail: 'Not found' }));
      }
    });
  });
  const port = await freePort();
  await new Promise((r) => srv.listen(port, '127.0.0.1', r));
  return { port, reqs, close: () => srv.close() };
}

/** Starts pk-server (Polar billing, e-mail verification, folder mailer) against the fake Polar.
 *  `products`: [[planId, monthlyProductId, yearlyProductId], ...] set before it serves. */
export async function startServer(polarPort, products = []) {
  const dataDir = mkdtempSync(join(tmpdir(), 'pk-e2e-'));
  const whKey = randomBytes(32);
  const port = await freePort();
  const api = `http://127.0.0.1:${port}`;
  const env = {
    ...process.env,
    PK_LISTEN: `127.0.0.1:${port}`,
    PK_DATA_DIR: dataDir,
    PK_PUBLIC_URL: api,
    PK_MAIL_PROVIDER: 'folder',
    PK_MAIL_DIR: join(dataDir, 'mail'),
    PK_EMAIL_VERIFICATION: 'true',
    PK_BILLING_PROVIDER: 'polar',
    PK_POLAR_TOKEN: 'polar_oat_fake',
    PK_POLAR_WEBHOOK_SECRET: `whsec_${whKey.toString('base64')}`,
    PK_POLAR_API: `http://127.0.0.1:${polarPort}`,
    PK_POLAR_PORTAL_URL: PORTAL,
    PK_SITE_URL: SITE,
    PK_ADMIN_ORIGINS: SITE,
    PK_LOG_LEVEL: 'warn',
  };
  for (const [plan, m, y] of products) {
    const set = spawnSync(BIN, ['admin', 'set-polar-products', plan, m, y], { env, encoding: 'utf8' });
    if (set.status !== 0) throw new Error(`${BIN} admin set-polar-products ${plan}: ${set.stderr}`);
  }
  const proc = spawn(BIN, ['serve'], { env, stdio: ['ignore', 'inherit', 'inherit'] });
  for (let i = 0; i < 100; i++) {
    try {
      const r = await fetch(`${api}/v1/meta`);
      if (r.ok) break;
    } catch { /* starting */ }
    await new Promise((r) => setTimeout(r, 200));
  }
  return { api, dataDir, whKey, proc, stop: () => proc.kill() };
}

/** Sends a Polar webhook signed like Standard Webhooks (`v1,<base64 HMAC-SHA256>`). */
export async function sendWebhook(api, whKey, event) {
  const body = JSON.stringify(event);
  const id = `wh_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  const ts = Math.floor(Date.now() / 1000);
  const sig = `v1,${createHmac('sha256', whKey).update(`${id}.${ts}.${body}`).digest('base64')}`;
  return fetch(`${api}/v1/billing/polar/webhook`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'webhook-id': id, 'webhook-timestamp': String(ts), 'webhook-signature': sig },
    body,
  });
}

/** Every mail the folder mailer wrote, oldest first: { file, text, to, subject }. */
export function mails(dataDir) {
  const out = [];
  const walk = (d) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (f.endsWith('.eml')) out.push(p);
    }
  };
  try { walk(join(dataDir, 'mail')); } catch { return []; }
  return out.sort().map((file) => {
    const text = readFileSync(file, 'utf8');
    const head = text.split(/\r?\n\r?\n/)[0];
    const h = (k) => (head.match(new RegExp(`^${k}: (.*)$`, 'mi')) || [])[1]?.trim() ?? '';
    return { file, text, to: h('To'), subject: h('Subject') };
  });
}

/** Waits (up to 10 s) for a mail matching `pred`. */
export async function waitForMail(dataDir, pred, what) {
  for (let i = 0; i < 50; i++) {
    const m = mails(dataDir).filter(pred).pop();
    if (m) return m;
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`no mail: ${what}\nmails: ${mails(dataDir).map((m) => `${m.to} | ${m.subject}`).join('\n')}`);
}
