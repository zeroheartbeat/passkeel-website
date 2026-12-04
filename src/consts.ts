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
// STORE: PassKeel and Keel Browser are distributed only through the Microsoft Store (signed and updated by
// the Store). Every download button on the site is Microsoft's official Microsoft Store badge
// (public/badges, unaltered artwork from get.microsoft.com/images) linking to the Store page, plus a winget
// command. Bump `version` when a new version is live in the Store; add its notes in src/releases.ts.
// ---------------------------------------------------------------------------------------------
export type StoreApp = { slug: 'passkeel' | 'keel'; name: string; productId: string; url: string; version: string };
export const STORE: Record<'passkeel' | 'keel', StoreApp> = {
  passkeel: { slug: 'passkeel', name: 'PassKeel', productId: '9NVJFL3XC41F', url: 'https://apps.microsoft.com/detail/9NVJFL3XC41F', version: '2.1.1' },
  keel: { slug: 'keel', name: 'Keel Browser', productId: '9NKLMVT3PPZK', url: 'https://apps.microsoft.com/detail/9NKLMVT3PPZK', version: '160.0.8180.0' },
};
/** The winget command that installs a product from the Microsoft Store source. */
export const wingetCommand = (app: StoreApp) => `winget install --id ${app.productId} --source msstore --accept-package-agreements`;

// Download logging. A click on a Store badge (or the winget copy button) fires a GET beacon to the telemetry
// gateway (URL below; never shown as page text) with source=store (or source=winget) and the product slug
// (data-dl-product: 'passkeel' or 'keel'). See components/DownloadScript.astro.
export const PRODUCT_SLUG = 'passkeel';
export const KEEL_PRODUCT_SLUG = 'keel';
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
  clarity: '', // e.g. 'abcd1234ef'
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
