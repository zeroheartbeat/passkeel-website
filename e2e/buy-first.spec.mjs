// Buy first, the plan follows the e-mail (passkeel-dev server, guest checkout): the pricing
// page in a real browser against a local pk-server and a fake Polar. There is no sign-in or
// sign-up on the site; accounts are made in the app (the server repo tests that part).
//
// A: Choose Solo -> guest checkout (no e-mail, no account) -> Polar -> /thanks; Polar's
//    order.paid for an e-mail with no account -> "plan is ready" mail (create the account in
//    the app) and the sales notice says pending.
// B: /thanks, /account (no password field, no WebAssembly, the portal link), Free is the
//    Microsoft Store badge, Team seats default 10 and 12 reaches the checkout.
import { test, expect } from '@playwright/test';
import { BIN, HAVE_SERVER, PORTAL, sendWebhook, startFakePolar, startServer, waitForMail } from './helpers.mjs';

test.skip(!HAVE_SERVER, `no pk-server at ${BIN} (build passkeel-dev or set PK_SERVER_BIN)`);

const STORE_URL = 'https://apps.microsoft.com/detail/9NVJFL3XC41F';
const SOLO_M = '00000000-0000-4000-8000-0000000000a1';
const SOLO_Y = '00000000-0000-4000-8000-0000000000a2';
const TEAM_M = '00000000-0000-4000-8000-0000000000b1';
const TEAM_Y = '00000000-0000-4000-8000-0000000000b2';

let polar;
let srv;
let api = '';

test.beforeAll(async () => {
  polar = await startFakePolar();
  srv = await startServer(polar.port, [['solo', SOLO_M, SOLO_Y], ['team', TEAM_M, TEAM_Y]]);
  api = srv.api;
  const meta = await (await fetch(`${api}/v1/meta`)).json();
  expect(meta.checkout).toBe(true);
  expect(meta.guestCheckout, 'this pk-server predates guest checkout').toBe(true);
  expect(meta.webSignup).toBe(false);
  expect(meta.portalUrl).toBe(PORTAL);
});

test.afterAll(async () => {
  srv?.stop();
  polar?.close();
});

// The cookie notice stays out of the way (as after "Decline").
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('pk_consent', 'no'); } catch { /* none */ } });
});

const q = () => `api=${encodeURIComponent(api)}`;
const checkouts = () => polar.reqs.filter((r) => r.method === 'POST' && r.path === '/v1/checkouts/');

test('A: Solo monthly, guest checkout, paid for a new e-mail', async ({ page }) => {
  await page.goto(`/pricing?${q()}`);
  const choose = page.locator('[data-choose="solo"]');
  await expect(choose).toBeVisible();
  await expect(page.locator('#buy-note')).toContainText('You’ll enter your e-mail at checkout');
  await expect(page.locator('#buy-note [data-portal-link]')).toHaveAttribute('href', PORTAL);
  await expect(page.locator('#plans')).not.toContainText(/sign in|sign up|create account/i);

  const before = checkouts().length;
  await choose.click();
  await page.waitForURL(/\/thanks\/?\?checkout_id=chk_\d+/, { timeout: 30_000 });
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Payment received');

  const chk = checkouts().slice(before).pop();
  expect(chk, JSON.stringify(polar.reqs)).toBeTruthy();
  expect(chk.body.products).toEqual([SOLO_M]);
  expect(chk.body.customer_email ?? null).toBeNull();
  expect(chk.body.metadata).toMatchObject({ plan: 'solo', interval: 'month', source: 'web' });
  expect(chk.body.success_url).toContain('/thanks?checkout_id={CHECKOUT_ID}');

  // Polar: paid, by an e-mail with no PassKeel account yet.
  const email = `e2e.buy.${Date.now()}@interop-mail.net`;
  const now = new Date();
  const end = new Date(now.getTime() + 30 * 86400_000).toISOString();
  const sub = {
    id: `sub_${Date.now()}`, status: 'active', product_id: SOLO_M, seats: null, recurring_interval: 'month',
    current_period_start: now.toISOString(), current_period_end: end, cancel_at_period_end: false, ended_at: null,
    modified_at: now.toISOString(), created_at: now.toISOString(), metadata: { plan: 'solo', interval: 'month', source: 'web' },
    customer: { id: 'cus_x', email },
  };
  const wh = await sendWebhook(api, srv.whKey, { type: 'order.paid', data: {
    id: `ord_${Date.now()}`, status: 'paid', billing_reason: 'purchase', product_id: SOLO_M, total_amount: 500, currency: 'usd',
    checkout_id: `chk_${checkouts().indexOf(chk) + 1}`, subscription_id: sub.id, subscription: sub,
    customer: { id: 'cus_x', email }, metadata: { plan: 'solo', interval: 'month', source: 'web' },
    created_at: now.toISOString(), modified_at: now.toISOString(),
  } });
  expect(wh.status, await wh.text()).toBe(200);

  const m = await waitForMail(srv.dataDir, (x) => x.to.includes(email), `the customer mail to ${email}`);
  expect(m.subject.startsWith('Your PassKeel Solo plan is ready'), m.subject).toBe(true);
  expect(m.text).toContain('/download');
  expect(m.text).toContain('Create account');
  const sales = await waitForMail(srv.dataDir, (x) => !x.to.includes(email) && x.text.includes(email) && x.text.includes('pending (no account yet)'), 'the sales notice (pending)');
  expect(sales.text).toContain('Solo');
});

test('B: /thanks shows both paths and the download', async ({ page }) => {
  await page.goto('/thanks?checkout_id=chk_test');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Payment received. Check your e-mail.');
  await expect(page.locator('#thanks-existing')).toContainText('Your plan is active');
  await expect(page.locator('#thanks-new')).toContainText('create your account with the same e-mail');
  // PassKeel comes from the Microsoft Store: the official badge (placement "thanks") and the winget command.
  const badge = page.locator('#thanks-new a[data-dl-source="store"][data-dl-placement="thanks"]');
  await expect(badge).toBeVisible();
  await expect(badge).toHaveAttribute('href', STORE_URL);
  await expect(page.locator('#thanks-new [data-dl-source="winget"]')).toHaveAttribute('data-copy', 'winget install --id 9NVJFL3XC41F --source msstore');
  await expect(page.locator('#thanks-new a[href*=".exe"], #thanks-new a[href*=".msix"]')).toHaveCount(0);
  await expect(page.locator('body')).toContainText('support@passkeel.com');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});

test('B: /account has no sign-in, no WebAssembly, and links the portal', async ({ page }) => {
  const wasm = [];
  page.on('request', (r) => { if (/\.wasm(\?|$)/.test(r.url()) || r.url().includes('/pk-web/')) wasm.push(r.url()); });
  await page.goto(`/account?${q()}`);
  await expect(page.getByRole('heading', { name: 'Manage your plan' })).toBeVisible();
  await expect(page.locator('#portal-btn')).toBeVisible();
  await expect(page.locator('#portal-btn')).toHaveAttribute('href', PORTAL);
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
  await expect(page.locator('input[type="email"]')).toHaveCount(0);
  await page.waitForLoadState('networkidle');
  expect(wasm).toEqual([]);
  // The header says "Manage plan", not "My Account".
  await expect(page.locator('.nv-account')).toHaveText('Manage plan');
});

test('B: Free is the Store badge; Team seats default 10, 12 reaches the checkout', async ({ page }) => {
  await page.goto(`/pricing?${q()}`);
  await expect(page.locator('[data-choose="team"]')).toBeVisible();
  const seats = page.locator('[data-seats="team"]');
  await expect(seats).toHaveValue('10');
  await expect(page.locator('[data-portal-link]').first()).toHaveAttribute('href', PORTAL);

  // Yearly, 12 seats.
  await page.click('[data-bill="annual"]');
  await seats.fill('12');
  const before = checkouts().length;
  const sent = page.waitForRequest((r) => r.url() === `${api}/v1/billing/checkout` && r.method() === 'POST');
  await page.click('[data-choose="team"]');
  const req = await sent;
  expect(req.headers().authorization).toBeUndefined();
  expect(req.postDataJSON()).toEqual({ planId: 'team', interval: 'year', seats: 12 });
  await page.waitForURL(/\/thanks\/?\?checkout_id=/, { timeout: 30_000 });
  const chk = checkouts().slice(before).pop();
  expect(chk, JSON.stringify(polar.reqs)).toBeTruthy();
  expect(chk.body.products).toEqual([TEAM_Y]);
  expect(chk.body.seats).toBe(12);

  // Too few seats: refused on the page, nothing sent.
  await page.goto(`/pricing?${q()}`);
  await page.locator('[data-seats="team"]').fill('9');
  await page.click('[data-choose="team"]');
  await expect(page.locator('[data-choose-err="team"]')).toContainText('members');
  expect(checkouts().length).toBe(before + 1);

  // Free: no checkout, the Microsoft Store badge (opens the Store page in a new tab; not followed here).
  const free = page.locator('[data-free] a[data-dl-source="store"]');
  await expect(free).toBeVisible();
  await expect(free).toHaveAttribute('href', STORE_URL);
  await expect(free).toHaveAttribute('target', '_blank');
  expect(checkouts().length).toBe(before + 1);
});
