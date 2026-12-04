// Sign-up on passkeel.com end to end (passkeel-dev DESIGN.md D567): the account page in a
// real browser against a local pk-server (e-mail verification on, the folder mailer) and a
// fake Polar. Paid: create account -> confirm with the e-mailed link -> the first tab goes
// on to checkout -> Polar's webhook -> the page shows the plan. Free: the sign-up tab is
// closed, the link's page signs in and ends on "Download PassKeel".
import { test, expect } from '@playwright/test';
import { spawn, spawnSync } from 'node:child_process';
import { createHmac, randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import { mkdtempSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const SITE = 'http://localhost:4329';
const BIN = process.env.PK_SERVER_BIN || join(here, '..', '..', 'passkeel-dev', 'target', 'debug', process.platform === 'win32' ? 'pk-server.exe' : 'pk-server');
const PASSWORD = 'correct horse battery staple';
const WH_KEY = randomBytes(32);
const SOLO_M = '00000000-0000-4000-8000-0000000000a1';
const SOLO_Y = '00000000-0000-4000-8000-0000000000a2';

let api = '';
let server;
let polar;
let dataDir = '';
/** Requests the fake Polar received. */
const polarReqs = [];

function env(port, polarPort) {
  return {
    ...process.env,
    PK_LISTEN: `127.0.0.1:${port}`,
    PK_DATA_DIR: dataDir,
    PK_PUBLIC_URL: `http://127.0.0.1:${port}`,
    PK_MAIL_PROVIDER: 'folder',
    PK_MAIL_DIR: join(dataDir, 'mail'),
    PK_EMAIL_VERIFICATION: 'true',
    PK_BILLING_PROVIDER: 'polar',
    PK_POLAR_TOKEN: 'polar_oat_fake',
    PK_POLAR_WEBHOOK_SECRET: `whsec_${WH_KEY.toString('base64')}`,
    PK_POLAR_API: `http://127.0.0.1:${polarPort}`,
    PK_SITE_URL: SITE,
    PK_ADMIN_ORIGINS: SITE,
    PK_LOG_LEVEL: 'warn',
  };
}

async function freePort() {
  return new Promise((res) => {
    const s = createServer();
    s.listen(0, '127.0.0.1', () => {
      const p = s.address().port;
      s.close(() => res(p));
    });
  });
}

test.beforeAll(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'pk-e2e-'));
  // The fake Polar: a checkout returns straight to the site's "payment received" URL.
  polar = createServer((req, res) => {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      let json = null;
      try { json = JSON.parse(body); } catch { /* none */ }
      polarReqs.push({ method: req.method, path: req.url, body: json });
      res.setHeader('content-type', 'application/json');
      if (req.method === 'POST' && req.url === '/v1/checkouts/') {
        res.statusCode = 201;
        res.end(JSON.stringify({ id: `chk_${polarReqs.length}`, url: `${SITE}/account?checkout=success&checkout_id=chk_${polarReqs.length}`, status: 'open' }));
      } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ detail: 'Not found' }));
      }
    });
  });
  const polarPort = await freePort();
  await new Promise((r) => polar.listen(polarPort, '127.0.0.1', r));
  const port = await freePort();
  api = `http://127.0.0.1:${port}`;
  const e = env(port, polarPort);
  const set = spawnSync(BIN, ['admin', 'set-polar-products', 'solo', SOLO_M, SOLO_Y], { env: e, encoding: 'utf8' });
  expect(set.status, `${BIN} admin set-polar-products: ${set.stderr}`).toBe(0);
  server = spawn(BIN, ['serve'], { env: e, stdio: ['ignore', 'inherit', 'inherit'] });
  for (let i = 0; i < 100; i++) {
    try {
      const r = await fetch(`${api}/v1/meta`);
      if (r.ok) break;
    } catch { /* starting */ }
    await new Promise((r) => setTimeout(r, 200));
  }
  const meta = await (await fetch(`${api}/v1/meta`)).json();
  expect(meta.webSignup).toBe(true);
  expect(meta.checkout).toBe(true);
});

test.afterAll(async () => {
  server?.kill();
  polar?.close();
});

/** The newest mail of `kind` to `to`, from the folder mailer. */
function mail(kind, to) {
  const out = [];
  const walk = (d) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (f.includes(`-${kind}-`)) out.push(p);
    }
  };
  try { walk(join(dataDir, 'mail')); } catch { return null; }
  const texts = out.sort().map((p) => readFileSync(p, 'utf8')).filter((t) => t.includes(`To: ${to}`));
  return texts.pop() || null;
}

async function waitForMail(kind, to) {
  for (let i = 0; i < 50; i++) {
    const m = mail(kind, to);
    if (m) return m;
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`no ${kind} mail to ${to}`);
}

function linkIn(m) {
  const u = m.match(/https?:\/\/\S+\/account\/\?verify=[A-Za-z0-9_-]+\S*/);
  if (!u) throw new Error(`no website link in ${m}`);
  return u[0];
}

async function fillSignUp(page, email) {
  await expect(page.locator('#wb-tab-signup')).toHaveAttribute('aria-selected', 'true');
  await page.fill('#wb-email', email);
  await page.fill('#wb-password', 'password1');
  await expect(page.locator('#wb-strength-label')).not.toHaveText('');
  await expect(page.locator('#wb-create')).toBeDisabled();
  await page.fill('#wb-password', PASSWORD);
  await expect(page.locator('#wb-meter')).toHaveAttribute('data-ok', 'true');
  await expect(page.locator('#wb-blocker')).toHaveText('Agree to the Usage policy to continue.');
  await page.click('#wb-aup-read');
  await expect(page.locator('#wb-aup-text')).toContainText('taking over, or trying to take over, accounts that are not yours');
  await page.check('#wb-aup');
  await expect(page.locator('#wb-create')).toBeEnabled();
  await page.click('#wb-create');
}

test('paid plan: create account, confirm by e-mail, checkout, plan shows', async ({ context, page }) => {
  const email = `e2e.paid.${Date.now()}@interop-mail.net`;
  await page.goto(`/account?api=${encodeURIComponent(api)}&plan=solo&interval=month#billing`);
  await expect(page.locator('#wb-signup')).toContainText('Then pay for Solo, billed monthly');
  await fillSignUp(page, email);
  await expect(page.getByRole('heading', { name: 'Check your inbox' })).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('#wb-app')).toContainText(email);

  // The e-mail links to the website's account page with the plan.
  const m = await waitForMail('verify', email);
  const link = linkIn(m);
  expect(link.startsWith(`${SITE}/account/?verify=`)).toBe(true);
  expect(link).toContain('&plan=solo&interval=month');
  // Opened in another tab (the link carries no API override; a test tab needs it).
  const tab = await context.newPage();
  await tab.goto(`${link}&api=${encodeURIComponent(api)}`);
  await expect(tab.getByRole('heading', { name: 'Confirm your e-mail address' })).toBeVisible();
  await tab.click('#wb-confirm');
  await expect(tab.locator('#wb-app')).toContainText('You’re confirmed');
  await tab.close();

  // The sign-up tab noticed, signed in and went to checkout; Polar sent it back.
  await page.waitForURL(/checkout=success/, { timeout: 30_000 });
  const chk = polarReqs.find((r) => r.method === 'POST' && r.path === '/v1/checkouts/' && r.body?.customer_email === email);
  expect(chk, JSON.stringify(polarReqs)).toBeTruthy();
  expect(chk.body.products).toEqual([SOLO_M]);
  const account = chk.body.external_customer_id;

  // Polar's webhook: the subscription is active.
  const now = new Date();
  const ev = { type: 'subscription.active', data: {
    id: `sub_${Date.now()}`, status: 'active', product_id: SOLO_M, seats: null, recurring_interval: 'month',
    current_period_end: new Date(now.getTime() + 30 * 86400_000).toISOString(), cancel_at_period_end: false, ended_at: null,
    modified_at: now.toISOString(), created_at: now.toISOString(), metadata: { account_id: account },
    customer: { id: 'cus_e2e', external_id: account, email } } };
  const body = JSON.stringify(ev);
  const id = `wh_${Date.now()}`;
  const ts = Math.floor(Date.now() / 1000);
  const sig = `v1,${createHmac('sha256', WH_KEY).update(`${id}.${ts}.${body}`).digest('base64')}`;
  const wh = await fetch(`${api}/v1/billing/polar/webhook`, { method: 'POST', headers: { 'content-type': 'application/json', 'webhook-id': id, 'webhook-timestamp': String(ts), 'webhook-signature': sig }, body });
  expect(wh.status).toBe(200);

  await expect(page.locator('#wb-app')).toContainText('your Solo plan is active', { timeout: 30_000 });
  await expect(page.locator('#wb-app')).toContainText('Solo plan');
  await expect(page.locator('#wb-app')).toContainText(`Signed in as ${email}`);
});

test('free plan: the link page signs in and ends on Download PassKeel', async ({ context, page }) => {
  const email = `e2e.free.${Date.now()}@interop-mail.net`;
  await page.goto(`/account?api=${encodeURIComponent(api)}&plan=free#billing`);
  await expect(page.locator('#wb-signup')).toContainText('Free: every feature');
  await fillSignUp(page, email);
  await expect(page.getByRole('heading', { name: 'Check your inbox' })).toBeVisible({ timeout: 30_000 });
  await page.close();

  const link = linkIn(await waitForMail('verify', email));
  expect(link).toContain('&plan=free');
  const tab = await context.newPage();
  await tab.goto(`${link}&api=${encodeURIComponent(api)}`);
  await tab.click('#wb-confirm');
  await expect(tab.locator('#wb-app')).toContainText('You’re confirmed');
  await expect(tab.locator('#wb-email')).toHaveValue(email);
  await tab.fill('#wb-password', PASSWORD);
  await tab.click('#wb-go');
  await expect(tab.getByRole('heading', { name: 'Your account is ready' })).toBeVisible({ timeout: 30_000 });
  await expect(tab.locator('#wb-ready a', { hasText: 'Download PassKeel' })).toBeVisible();
  await expect(tab.locator('#wb-app')).toContainText('Free plan');
  expect(polarReqs.some((r) => r.body?.customer_email === email)).toBe(false);
});
