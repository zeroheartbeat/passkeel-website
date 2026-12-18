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
// STORE: PassKeel and Keel Browser are distributed only through the Microsoft Store (signed and updated by the
// Store). Every download button on the site is Microsoft's official Store badge (public/badges, unaltered artwork
// from get.microsoft.com/images) linking to the product's Store page, plus a winget command. The site offers no
// setup files or checksums.
// version = what the Store serves now. Bump it only when a new version is live in the Store, and add its
// notes in src/releases.ts.
// ---------------------------------------------------------------------------------------------
export type StoreSlug = 'passkeel' | 'keel';
export type StoreApp = { slug: StoreSlug; name: string; productId: string; url: string; version: string };
export const STORE: Record<StoreSlug, StoreApp> = {
  // 2.5.0 is live in the Store (18 Dec). Before: 2.4.1 (17 Dec), 2.4.0 (16 Dec), 2.3.0 (15 Dec), 2.1.4 (11 Dec).
  // 2.1.2, 2.1.3 and 2.2 never reached the Store.
  passkeel: { slug: 'passkeel', name: 'PassKeel', productId: '9NVJFL3XC41F', url: 'https://apps.microsoft.com/detail/9NVJFL3XC41F', version: '2.5.0' },
  // The Store serves the package Delta-1Labs.KeelBrowser_160.8180.0.0, i.e. Keel 160.0.8180.0.
  keel: { slug: 'keel', name: 'Keel Browser', productId: '9NKLMVT3PPZK', url: 'https://apps.microsoft.com/detail/9NKLMVT3PPZK', version: '160.0.8180.0' },
};
/** The winget command that installs a product from the Microsoft Store source. */
export const wingetCommand = (app: StoreApp) => `winget install --id ${app.productId} --source msstore`;

// Download logging. A GET beacon to DOWNLOAD_ENDPOINT (redirect: 'manual'; the URL is never shown as page text)
// records each download intent: a Store badge click (source=store) or a winget copy (source=winget), for PassKeel
// and Keel Browser alike. Each element carries its product slug (data-dl-product): 'passkeel' or 'keel'; where on
// the site it was goes to the GTM dataLayer only (data-dl-placement). See components/DownloadScript.astro.
export const PRODUCT_SLUG = 'passkeel';
export const DOWNLOAD_ENDPOINT = 'https://telemetry.delta1labs.com/download';
export const DOWNLOAD_PLATFORM = 'win-x64';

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

// Plans. Owner-approved pricing v2 (17 Dec 2026): every plan has the anti-detect browser, proxies, extensions and
// Mails; plans differ in limits, and in the local API (Solo and up), the recorder and schedules (Pro and up), sync
// (Solo and up) and Outreach (Pro and up).
// The numbers come from src/data/plans.json, the build-time copy of the server's GET /v1/plans
// (`npm run sync:plans` refreshes it); /pricing also reads them live in the browser (lib/plans.ts).
// Checkout is not live yet (billing is a mock): PAID_PLANS_LIVE stays false until it is.
import PLAN_DATA from './data/plans.json';
import { normalizePlans, view, type PlanView } from './lib/plans';

export type Plan = PlanView & { blurb: string; popular?: boolean };

const BLURBS: Record<string, string> = {
  free: 'The browser, proxies and Mails, for a handful of profiles.',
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

/** Sales contact: custom plans (more members than a plan allows: 100 on Team, 200 on Scale). */
export const SALES_EMAIL = 'sales@passkeel.com';
/** Extra members per plan, from each plan's own data: US dollars a month each, and the member cap in all. */
export const EXTRA_SEATS: Record<string, { price: number; max: number }> = Object.fromEntries(
  PLANS.filter((p) => p.extraSeat && p.seatMax).map((p) => [p.id, { price: p.extraSeat as number, max: p.seatMax as number }]),
);
/** Date the competitor prices on /pricing were taken from public price pages. */
// Polar's customer portal. The org slug is fixed by Polar, so customers get passkeel.com/manage
// (server PK_POLAR_PORTAL_URL) and this page forwards them here. Change only this line if the slug changes.
export const POLAR_PORTAL = 'https://polar.sh/corebridge-software-llc/portal';

export const PRICES_COMPARED_ON = '4 December 2026';

export const PAID_PLANS_LIVE = false;
