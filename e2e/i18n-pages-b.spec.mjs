// German, French and Spanish legal, customer and docs-home pages (branch i18n-pages-b). Static pages only; no pk-server
// needed (the account page's portal lookup fails quietly and keeps its support text).
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager\.com|clarity\.ms|telemetry\./, (r) => r.abort());
  await page.addInitScript(() => { try { localStorage.setItem('pk_consent', 'no'); localStorage.setItem('pk_lang_suggest', 'chosen'); } catch { /* none */ } });
});

for (const [lang, title, notice] of [['de', 'Datenschutzerklärung', 'rechtlich verbindlich'], ['fr', 'Politique de confidentialité', 'seule la version anglaise fait foi'], ['es', 'Política de privacidad', 'la versión en inglés es la vinculante']]) {
  test(`/${lang}/privacy: translated, binding-English notice, placeholders filled, links localised`, async ({ page }) => {
    await page.goto(`/${lang}/privacy`);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    await expect(page.locator('.translation-note')).toContainText(notice);
    await expect(page.locator('.translation-note a')).toHaveAttribute('href', '/privacy');
    await expect(page.locator('article')).toContainText('Vanguard Systems Group LLC');
    await expect(page.locator('article')).not.toContainText('%PRIVACY');
    await expect(page.locator('article a[href="mailto:privacy@passkeel.com"]').first()).toBeVisible();
    await expect(page.locator(`article a[href="/${lang}/aup"]`)).toHaveCount(1);
  });
}

test('legal pages exist in German, French and Spanish', async ({ page }) => {
  for (const lang of ['de', 'fr', 'es']) {
    for (const name of ['terms', 'cookies', 'aup', 'telemetry']) {
      const r = await page.goto(`/${lang}/${name}`);
      expect(r?.status(), `/${lang}/${name}`).toBe(200);
      await expect(page.locator('.translation-note')).toBeVisible();
    }
  }
  await page.goto('/de/cookies');
  await expect(page.locator('article')).toContainText('GTM-WNSFJRQ8');
  await expect(page.locator('article')).toContainText('zoqq7unzxe');
  await page.goto('/es/cookies');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Política de cookies');
  await expect(page.locator('article')).toContainText('GTM-WNSFJRQ8');
  await expect(page.locator('article')).toContainText('zoqq7unzxe');
  await page.goto('/es/telemetry');
  await expect(page.locator('article')).toContainText('PASSKEEL_NO_TELEMETRY=1');
  await expect(page.locator('article')).toContainText('%LOCALAPPDATA%\\Keel\\install-id');
});

test('/de/thanks, /fr/thanks and /es/thanks: translated, same download paths', async ({ page }) => {
  for (const [lang, h1, existing] of [['de', 'Zahlung erhalten', 'Ihr Tarif ist aktiv'], ['fr', 'Paiement reçu', 'Votre formule est active'], ['es', 'Pago recibido', 'Su plan está activo']]) {
    await page.goto(`/${lang}/thanks?checkout_id=chk_test`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(h1);
    await expect(page.locator('#thanks-existing')).toContainText(existing);
    await expect(page.locator('#thanks-new a[data-dl-source="store"][data-dl-placement="thanks"]')).toHaveAttribute('href', new RegExp(`hl=${lang}-${lang}`));
    await expect(page.locator('#thanks-new [data-dl-source="winget"]')).toHaveAttribute('data-copy', 'winget install --id 9NVJFL3XC41F --source msstore');
  }
});

test('/thanks switches to the checkout language when the checkout page left one, keeping ?checkout_id', async ({ page }) => {
  await page.goto('/thanks?checkout_id=chk_plain');
  await expect(page).toHaveURL(/\/thanks\/?\?checkout_id=chk_plain$/);
  await page.evaluate(() => localStorage.setItem('pk_checkout_locale', JSON.stringify({ l: 'fr', t: Date.now() })));
  await page.goto('/thanks?checkout_id=chk_1');
  await expect(page).toHaveURL(/\/fr\/thanks\/?\?checkout_id=chk_1$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Paiement reçu');
  expect(await page.evaluate(() => localStorage.getItem('pk_checkout_locale'))).toBeNull();
  // A stale value is ignored (and cleared).
  await page.evaluate(() => localStorage.setItem('pk_checkout_locale', JSON.stringify({ l: 'de', t: Date.now() - 3 * 864e5 })));
  await page.goto('/thanks?checkout_id=chk_2');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Payment received');
  // Spanish too (the hand-off reads alternates(), so it covers every translated language).
  await page.evaluate(() => localStorage.setItem('pk_checkout_locale', JSON.stringify({ l: 'es', t: Date.now() })));
  await page.goto('/thanks?checkout_id=chk_3');
  await expect(page).toHaveURL(/\/es\/thanks\/?\?checkout_id=chk_3$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Pago recibido');
  expect(await page.evaluate(() => localStorage.getItem('pk_checkout_locale'))).toBeNull();
});

test('/de/account, /fr/account and /es/account: translated, no sign-in, localised pricing link', async ({ page }) => {
  for (const [lang, heading] of [['de', 'Tarif verwalten'], ['fr', 'Gérer votre abonnement'], ['es', 'Gestione su plan']]) {
    await page.goto(`/${lang}/account`);
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    await expect(page.locator('input[type="password"]')).toHaveCount(0);
    await expect(page.locator('#portal-note')).toHaveAttribute('data-with-portal', /Polar/);
    await expect(page.locator('#billing a[href*="/pricing"]').first()).toBeVisible();
  }
});

test('/de/docs, /fr/docs and /es/docs: translated frame, docs links fall back to English (EN)', async ({ page }) => {
  await page.goto('/de/docs');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Dokumentation');
  await expect(page.getByRole('heading', { level: 3, name: 'Proxys' })).toBeVisible();
  await expect(page.locator('#docs-q')).toHaveAttribute('placeholder', 'Doku durchsuchen …');
  await page.goto('/fr/docs');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Documentation');
  await expect(page.getByRole('heading', { level: 3, name: 'Équipes et partage' }).or(page.getByRole('heading', { level: 3, name: /Équipes/ }))).toBeVisible();
  await page.goto('/es/docs');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Documentación');
  await expect(page.getByRole('heading', { level: 3, name: 'Equipos y uso compartido' })).toBeVisible();
  await expect(page.locator('#docs-q')).toHaveAttribute('placeholder', 'Buscar en la documentación…');
});
