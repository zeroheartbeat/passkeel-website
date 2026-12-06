import { PRIVACY_EMAIL } from './contacts.mjs';

// Central site configuration. Everything a release or the owner needs to change lives here.

export const SITE = {
  name: 'PassKeel',
  company: 'Vanguard Systems Group LLC',
  legalName: 'Vanguard Systems Group LLC', // the company behind PassKeel and Keel (owner, 4 Dec 2026)
  companyUrl: 'https://passkeel.com',
  url: 'https://passkeel.com',
  tagline: 'Many browser profiles. One calm workspace.',
  description:
    'PassKeel is a Windows app for running many isolated browser profiles side by side, each with its own consistent fingerprint, proxy, cookies and extensions, powered by Keel, our own Chromium-based browser.',
  // Contact addresses, all on passkeel.com (owner, 4 Dec 2026): support@, privacy@ (set in src/contacts.mjs) and abuse@.
  support: 'support@passkeel.com',
  sales: 'support@passkeel.com',
  privacy: PRIVACY_EMAIL,
  abuse: 'abuse@passkeel.com',
  security: 'support@passkeel.com',
  github: '', // empty = no social row (no public PassKeel GitHub page yet)
};

// ---------------------------------------------------------------------------------------------
// INSTALLER: bump these lines on a new release (version label, short label, direct file URL, SHA-256, size).
// The SHA-256 is optional; when empty the download page points to the release notes for it.
// preview: true only for test builds; false shows the build as a normal release site-wide.
// ---------------------------------------------------------------------------------------------
export const INSTALLER = {
  version: '2.1.3',
  short: '2.1.3',
  preview: false,
  url: 'https://github.com/zeroheartbeat/passkeel-downloads/releases/download/v2.1.3/PassKeel-2.1.3-setup.exe',
  sha256: '3395ea59d7208d38c13b6a06354bb36bf8c26acf16f65e3d87fea061ddda3b12',
  sizeMb: 220,
  releasesUrl: 'https://github.com/zeroheartbeat/passkeel-downloads/releases',
  platform: 'win-x64',
};

// ---------------------------------------------------------------------------------------------
// KEEL_INSTALLER: the standalone Keel browser. Same fields as INSTALLER; product slug 'keel'.
// ---------------------------------------------------------------------------------------------
export const KEEL_INSTALLER = {
  version: '160.0.8180.0',
  short: '160.0.8180.0',
  preview: false,
  url: 'https://github.com/zeroheartbeat/passkeel-downloads/releases/download/keel-160.0.8180.0/Keel-160.0.8180.0-setup.exe',
  sha256: 'e33322fff9c5e8237fa5900cb9f6a055c2c4b28557f5de1828487ff3912ff5a8',
  sizeMb: 146,
  releasesUrl: 'https://github.com/zeroheartbeat/passkeel-downloads/releases',
  platform: 'win-x64',
};

// Download logging. The telemetry gateway (URL below; never shown as page text) records a download_events row
// and 302s to the file. Because its file map can be stale, buttons link DIRECTLY to the installer URL and a
// GET beacon to DOWNLOAD_ENDPOINT (redirect: 'manual') records the download. Each button carries its product
// slug (data-dl-product): 'passkeel' or 'keel'. See components/DownloadScript.astro.
export const PRODUCT_SLUG = 'passkeel';
export const KEEL_PRODUCT_SLUG = 'keel';
export const DOWNLOAD_ENDPOINT = 'https://telemetry.delta1labs.com/download';

// Analytics. EMPTY = that tracker is off and no script is injected (and no cookie notice is shown).
// Owner: create a GA4 property and a Clarity project for passkeel.com and paste the IDs here.
// Never reuse another site's IDs.
// gtm: the site's Google Tag Manager container (owner, 3 Dec 2026). GA4 and other tags are configured inside
// GTM, so ga4 stays empty unless a tag is wanted outside it.
export const ANALYTICS = {
  gtm: 'GTM-WNSFJRQ8',
  ga4: '', // e.g. 'G-XXXXXXXXXX'
  clarity: 'zoqq7unzxe', // Microsoft Clarity project for passkeel.com (owner, 6 Dec 2026)
};
export const ANALYTICS_ON = Boolean(ANALYTICS.gtm || ANALYTICS.ga4 || ANALYTICS.clarity);

// Plans. Owner-approved pricing (4 Dec 2026). Every plan has every feature; plans differ only in limits.
// The numbers come from src/data/plans.json, the build-time copy of the server's GET /v1/plans
// (`npm run sync:plans` refreshes it); /pricing also reads them live in the browser (lib/plans.ts).
// Checkout is not live yet (billing is a mock): PAID_PLANS_LIVE stays false until it is.
import PLAN_DATA from './data/plans.json';
import { normalizePlans, view, type PlanView } from './lib/plans';

export type Plan = PlanView & { blurb: string; popular?: boolean };

const BLURBS: Record<string, string> = {
  free: 'Every feature, for a handful of profiles.',
  solo: 'For one person running many accounts.',
  pro: 'For power users and small crews.',
  team: 'For agencies and teams sharing profiles.',
  scale: 'For large operations.',
};
/** The plan highlighted as "Most popular". */
export const POPULAR_PLAN = 'pro';

export const PLANS: Plan[] = normalizePlans(PLAN_DATA)
  .filter((p) => p.public !== false)
  .map((p) => ({ ...view(p), blurb: BLURBS[p.id] ?? '', popular: p.id === POPULAR_PLAN }));

/** Extra seats on the Team plan, US dollars a month each. */
export const TEAM_EXTRA_SEAT = PLANS.find((p) => p.id === 'team')?.extraSeat ?? 2;
/** Date the competitor prices on /pricing were taken from public price pages. */
// Polar's customer portal. The org slug is fixed by Polar, so customers get passkeel.com/manage
// (server PK_POLAR_PORTAL_URL) and this page forwards them here. Change only this line if the slug changes.
export const POLAR_PORTAL = 'https://polar.sh/corebridge-software-llc/portal';

export const PRICES_COMPARED_ON = '4 December 2026';

export const PAID_PLANS_LIVE = false;
