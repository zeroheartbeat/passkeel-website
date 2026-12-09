// Languages (src/i18n): English at the plain addresses, German under /de/, French under /fr/, Spanish under /es/
// (so far only the Spanish home page). Static pages only;
// no pk-server needed. Analytics scripts are blocked so the tests never call Google or Microsoft.
import { test, expect } from '@playwright/test';

const PK_STORE = 'https://apps.microsoft.com/detail/9NVJFL3XC41F';
const KEEL_STORE = 'https://apps.microsoft.com/detail/9NKLMVT3PPZK';

test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager\.com|clarity\.ms|telemetry\./, (r) => r.abort());
});

/** Skip the cookie notice and the language suggestion (tests that need them clear storage themselves). */
const quiet = (page) => page.addInitScript(() => { try { localStorage.setItem('pk_consent', 'no'); localStorage.setItem('pk_lang_suggest', 'chosen'); } catch { /* none */ } });

const OG = { de: 'de_DE', fr: 'fr_FR', es: 'es_ES' };
// The header "Pricing" link: translated in de and fr; Spanish falls back to the English page until /es/pricing exists.
const PRICING = { de: ['Preise', '/de/pricing'], fr: ['Tarifs', '/fr/pricing'], es: ['Precios', '/pricing'] };
for (const [path, lang, title] of [
  ['/de/', 'de', 'PassKeel: viele Browserprofile, ein Arbeitsplatz'],
  ['/fr/', 'fr', 'PassKeel : de nombreux profils de navigateur, un seul espace de travail'],
  ['/es/', 'es', 'PassKeel: muchos perfiles de navegador, un solo espacio de trabajo'],
]) {
  test(`${path} renders in ${lang} with hreflang, canonical and og:locale`, async ({ page }) => {
    await quiet(page);
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://passkeel.com${path}`);
    const alts = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((ls) => ls.map((l) => [l.getAttribute('hreflang'), l.getAttribute('href')]));
    expect(alts).toEqual([
      ['en', 'https://passkeel.com/'],
      ['de', 'https://passkeel.com/de/'],
      ['fr', 'https://passkeel.com/fr/'],
      ['es', 'https://passkeel.com/es/'],
      ['x-default', 'https://passkeel.com/'],
    ]);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', OG[lang]);
    const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(ld['@graph'].every((n) => n.inLanguage === lang)).toBe(true);
    // Untranslated targets fall back to the English page; translated ones stay in the language.
    await expect(page.locator('#site-header a[aria-label]').first()).toHaveAttribute('href', path);
    await expect(page.locator('#site-header a.nv-trigger', { hasText: PRICING[lang][0] })).toHaveAttribute('href', PRICING[lang][1]);
  });
}

test('English pages keep their titles, lang and plain addresses', async ({ page }) => {
  await quiet(page);
  for (const [path, title] of [
    ['/', 'PassKeel: many browser profiles, one workspace'],
    ['/pricing/', 'Pricing | PassKeel'],
    ['/download/', 'Download | PassKeel'],
    ['/products/keel-browser/', 'Keel Browser | PassKeel'],
    ['/docs/getting-started/', 'Quick start | PassKeel'],
    ['/blog/', 'Blog | PassKeel'],
  ]) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://passkeel.com${path}`);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
  }
  // The home page lists its translations.
  await page.goto('/');
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(5);
  await expect(page.locator('#cookie-notice')).toBeHidden();
});

test('header switcher: English -> Deutsch -> Français -> Español -> English', async ({ page }) => {
  await quiet(page);
  await page.goto('/');
  const sw = page.locator('#site-header details[data-lang-switcher]');
  await sw.locator('summary').click();
  await sw.getByRole('link', { name: 'Deutsch' }).click();
  await expect(page).toHaveURL(/\/de\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('jedes ein eigenes Gerät');
  await sw.locator('summary').click();
  await sw.getByRole('link', { name: 'Français' }).click();
  await expect(page).toHaveURL(/\/fr\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('chacun son propre appareil');
  await sw.locator('summary').click();
  await sw.getByRole('link', { name: 'Español' }).click();
  await expect(page).toHaveURL(/\/es\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('cada uno, su propio dispositivo');
  await sw.locator('summary').click();
  await sw.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/localhost:\d+\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

// Every public page is translated now; check:links enforces that each /de or /fr page has an English original.
test('switcher on a docs page goes to the same page in the other languages', async ({ page }) => {
  await quiet(page);
  await page.goto('/docs/getting-started/');
  const sw = page.locator('#site-header details[data-lang-switcher]');
  await sw.locator('summary').click();
  await expect(sw.getByRole('link', { name: /Deutsch/ })).toHaveAttribute('href', '/de/docs/getting-started');
  // Spanish docs are not translated yet: the switcher offers the Spanish home page, marked as such.
  const es = sw.getByRole('link', { name: /Español/ });
  await expect(es).toHaveAttribute('href', '/es/');
  await expect(es).toContainText('página de inicio');
  // Footer switcher too.
  await expect(page.locator('footer nav[aria-label="Language"] a', { hasText: 'Français' })).toHaveAttribute('href', '/fr/docs/getting-started');
});

test('mobile menu has the switcher', async ({ page }) => {
  await quiet(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/de/');
  await page.locator('#mobile-open').click();
  await expect(page.locator('#mobile-open')).toHaveAttribute('aria-label', 'Menü schließen');
  const fr = page.locator('#mobile-nav nav[aria-label="Sprache"] a', { hasText: 'Français' });
  await expect(fr).toBeVisible();
  await fr.click();
  await expect(page).toHaveURL(/\/fr\/$/);
});

test('analytics consent notice is translated; consent logic unchanged', async ({ page }) => {
  for (const [path, text, accept, decline] of [
    ['/de/', 'Analyse-Cookies', 'Akzeptieren', 'Ablehnen'],
    ['/fr/', 'cookies de mesure d’audience', 'Accepter', 'Refuser'],
    ['/es/', 'cookies de analítica', 'Aceptar', 'Rechazar'],
    ['/', 'analytics cookies', 'Accept', 'Decline'],
  ]) {
    await page.goto(path);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    const box = page.locator('#cookie-notice');
    await expect(box).toBeVisible();
    await expect(box).toContainText(text);
    await expect(box.locator('[data-consent="yes"]')).toHaveText(accept);
    await expect(box.locator('[data-consent="no"]')).toHaveText(decline);
    await box.locator('[data-consent="no"]').click();
    await expect(box).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem('pk_consent'))).toBe('no');
  }
  await page.goto('/de/');
  // The cookie policy is translated (src/pages/de/cookies.md), so the notice links the German page.
  await expect(page.locator('#cookie-notice a')).toHaveAttribute('href', '/de/cookies');
});

test('German, French and Spanish Store badges: localised artwork, alt text and ?hl=', async ({ page }) => {
  await quiet(page);
  for (const [path, hl, alt, img] of [
    ['/de/', 'de-de', 'Vom Microsoft Store herunterladen', '-de.svg'],
    ['/fr/', 'fr-fr', 'Télécharger à partir de Microsoft Store', '-fr.svg'],
    ['/es/', 'es-es', 'Descargar desde Microsoft Store', '-es.svg'],
  ]) {
    await page.goto(path);
    const pk = page.locator('a[data-dl-source="store"][data-dl-product="passkeel"]');
    expect(await pk.count()).toBeGreaterThan(0);
    for (const b of await pk.all()) {
      await expect(b).toHaveAttribute('href', `${PK_STORE}?hl=${hl}`);
      await expect(b.locator('img')).toHaveAttribute('alt', alt);
      expect(await b.locator('img').getAttribute('src')).toMatch(new RegExp(`microsoft-store-badge-(dark|light)${img.replace('.', '\\.')}$`));
    }
    for (const b of await page.locator('a[data-dl-source="store"][data-dl-product="keel"]').all()) {
      await expect(b).toHaveAttribute('href', `${KEEL_STORE}?hl=${hl}`);
    }
    // The badge file itself is served.
    const src = await pk.first().locator('img').getAttribute('src');
    expect((await page.request.get(src)).status()).toBe(200);
  }
  // English keeps the plain Store URL and the English badge.
  await page.goto('/');
  await expect(page.locator('a[data-dl-source="store"][data-dl-product="passkeel"]').first()).toHaveAttribute('href', PK_STORE);
});

test('suggestion bar: once, in the browser language, only where a translation exists', async ({ browser }) => {
  const ctx = await browser.newContext({ locale: 'de-DE' });
  const page = await ctx.newPage();
  await page.route(/googletagmanager\.com|clarity\.ms|telemetry\./, (r) => r.abort());
  await page.addInitScript(() => { try { localStorage.setItem('pk_consent', 'no'); } catch { /* none */ } });
  await page.goto('/');
  const bar = page.locator('#lang-suggest');
  await expect(bar).toBeVisible();
  await expect(bar).toContainText('Diese Seite gibt es auch auf Deutsch.');
  await expect(bar.locator('a')).toHaveAttribute('href', '/de/');
  await expect(page).toHaveURL(/localhost:\d+\/$/); // no automatic redirect
  await page.goto('/docs/getting-started/');
  await expect(page.locator('#lang-suggest a')).toHaveAttribute('href', '/de/docs/getting-started'); // same page in German
  await page.goto('/');
  await bar.locator('[data-lsg-close]').click();
  await expect(bar).toBeHidden();
  await page.reload();
  await expect(page.locator('#lang-suggest')).toBeHidden();
  await ctx.close();
});

test('suggestion bar in Spanish: offered on the home page, not on a page without a Spanish version', async ({ browser }) => {
  const ctx = await browser.newContext({ locale: 'es-ES' });
  const page = await ctx.newPage();
  await page.route(/googletagmanager\.com|clarity\.ms|telemetry\./, (r) => r.abort());
  await page.addInitScript(() => { try { localStorage.setItem('pk_consent', 'no'); } catch { /* none */ } });
  await page.goto('/');
  const bar = page.locator('#lang-suggest');
  await expect(bar).toBeVisible();
  await expect(bar).toContainText('Esta página también está disponible en español.');
  await expect(bar.locator('a')).toHaveAttribute('href', '/es/');
  await page.goto('/docs/getting-started/');
  await expect(page.locator('#lang-suggest')).toBeHidden();
  await ctx.close();
});

test('search on /es/ uses the Spanish index', async ({ page }) => {
  await quiet(page);
  const fetched = [];
  page.on('request', (r) => { if (r.url().includes('search-index.json')) fetched.push(new URL(r.url()).pathname); });
  await page.goto('/es/');
  await page.locator('#site-header [data-search-open]').click();
  await page.locator('#search-input').fill('Precios');
  await expect(page.locator('#search-results a').first()).toContainText('Precios');
  expect(fetched).toEqual(['/es/search-index.json']);
});

test('search on /de/ uses the German index', async ({ page }) => {
  await quiet(page);
  const fetched = [];
  page.on('request', (r) => { if (r.url().includes('search-index.json')) fetched.push(new URL(r.url()).pathname); });
  await page.goto('/de/');
  await page.locator('#site-header [data-search-open]').click();
  await page.locator('#search-input').fill('Preise');
  await expect(page.locator('#search-results a').first()).toContainText('Preise');
  expect(fetched).toEqual(['/de/search-index.json']);
});

test('a missing /fr/ address shows the 404 in French', async ({ page }) => {
  await quiet(page);
  await page.goto('/fr/nope-not-here');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('n’existe pas');
});

test('a missing /es/ address shows the 404 in Spanish', async ({ page }) => {
  await quiet(page);
  await page.goto('/es/nope-not-here');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('no existe');
});
