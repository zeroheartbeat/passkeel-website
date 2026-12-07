// End-to-end tests of passkeel.com against a local pk-server (passkeel-dev DESIGN.md D567).
// `npm run test:e2e` builds the site, serves it with `astro preview` on localhost:4329 and
// runs e2e/*.spec.mjs. The specs start their own pk-server (PK_SERVER_BIN, default
// ../passkeel-dev/target/debug/pk-server.exe) and a fake Polar. Chromium by default;
// PK_E2E_ALL=1 adds Firefox and WebKit (Safari's engine): `npx playwright install firefox webkit`.
import { defineConfig, devices } from '@playwright/test';

// PK_E2E_PORT picks another port when 4329 is taken (for example by a stale preview).
const PORT = Number(process.env.PK_E2E_PORT || 4329);

export default defineConfig({
  testDir: 'e2e',
  testMatch: /.*\.spec\.mjs/,
  timeout: 120_000,
  workers: 1,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORT}`, headless: true },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    ...(process.env.PK_E2E_ALL ? [{ name: 'firefox', use: { ...devices['Desktop Firefox'] } }, { name: 'webkit', use: { ...devices['Desktop Safari'] } }] : []),
  ],
  webServer: {
    command: `npx astro preview --port ${PORT} --host localhost`,
    url: `http://localhost:${PORT}/account/`,
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
