// Keel Browser comes from the Microsoft Store only (product 9NKLMVT3PPZK): every Keel download is the official
// Store badge (beacon product=keel, source=store) plus the winget command (source=winget). No setup file, SHA-256
// or SmartScreen guidance. Static pages only; no pk-server needed.
import { test, expect } from '@playwright/test';

const KEEL_URL = 'https://apps.microsoft.com/detail/9NKLMVT3PPZK';
const KEEL_WINGET = 'winget install --id 9NKLMVT3PPZK --source msstore';

for (const path of ['/download/', '/products/keel-browser/', '/pricing/', '/', '/release-notes/']) {
  test(`Keel on ${path} is the Store badge, no setup file`, async ({ page }) => {
    await page.goto(path);
    const badges = page.locator('a[data-dl-source="store"][data-dl-product="keel"]');
    expect(await badges.count()).toBeGreaterThan(0);
    for (const b of await badges.all()) {
      await expect(b).toHaveAttribute('href', KEEL_URL);
      await expect(b).toHaveAttribute('target', '_blank');
      await expect(b.locator('img')).toHaveAttribute('alt', 'Download from the Microsoft Store');
    }
    const html = await page.content();
    expect(html).not.toContain('setup.exe');
    expect(html).not.toMatch(/passkeel-downloads\/releases/);
    expect(html).not.toMatch(/SmartScreen/i);
  });
}

test('Keel winget command on /download and the Keel page', async ({ page }) => {
  for (const path of ['/download/', '/products/keel-browser/']) {
    await page.goto(path);
    await expect(page.locator('[data-dl-source="winget"][data-dl-product="keel"]').first()).toHaveAttribute('data-copy', KEEL_WINGET);
  }
});
