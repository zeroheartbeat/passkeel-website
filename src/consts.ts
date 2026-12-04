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
  // Contact addresses, all on passkeel.com (owner, 4 Dec 2026). privacy@ and abuse@
  // are the addresses the app and its privacy notice already name (owner: make sure both mailboxes exist).
  support: 'support@passkeel.com',
  sales: 'support@passkeel.com',
  privacy: 'privacy@passkeel.com',
  abuse: 'abuse@passkeel.com',
  security: 'support@passkeel.com',
  github: '', // empty = no social row (no public PassKeel GitHub page yet)
};

// ---------------------------------------------------------------------------------------------
// INSTALLER: bump these lines on a new release (version label, short label, direct file URL, SHA-256, size).
// The SHA-256 is optional; when empty the download page points to the release notes for it.
// preview: true while builds are test/trial builds; false shows the build as a normal release site-wide.
// ---------------------------------------------------------------------------------------------
export const INSTALLER = {
  version: '0.2.0 (trial 18)',
  short: '0.2.0',
  preview: false,
  url: 'https://github.com/zeroheartbeat/passkeel-downloads/releases/download/trial18/PassKeel-0.2.0-trial18-setup.exe',
  sha256: 'a3314f6395edac581b6290ca311f4dfd132778b59c2c3fce1f3aa1dae63362da',
  sizeMb: 220,
  releasesUrl: 'https://github.com/zeroheartbeat/passkeel-downloads/releases',
  platform: 'win-x64',
};

// ---------------------------------------------------------------------------------------------
// KEEL_INSTALLER: the standalone Keel browser. Same fields as INSTALLER; product slug 'keel'.
// ---------------------------------------------------------------------------------------------
export const KEEL_INSTALLER = {
  version: '160.0.8180.0 r3.1',
  short: 'r3.1',
  preview: false,
  url: 'https://github.com/zeroheartbeat/passkeel-downloads/releases/download/keel-r3.1/Keel-160.0.8180.0-r3.1-setup.exe',
  sha256: '024b6a1f25c42c58097a8fbd84239b9216558820bee96e694faef90986075b60',
  sizeMb: 153,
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
  clarity: '', // e.g. 'abcd1234ef'
};
export const ANALYTICS_ON = Boolean(ANALYTICS.gtm || ANALYTICS.ga4 || ANALYTICS.clarity);

// Plans. Owner-approved pricing (4 Dec 2026). Every plan has every feature; plans differ only in limits.
// Checkout is not live yet (billing is a mock): PAID_PLANS_LIVE stays false until it is.
export type Plan = {
  id: string;
  name: string;
  /** US dollars per month, billed monthly. */
  monthly: number;
  /** US dollars per month, billed yearly (null = no yearly option). */
  annual: number | null;
  blurb: string;
  profiles: string;
  seats: string;
  /** Total encrypted sync storage for the account. */
  storage: string;
  /** Largest single profile that syncs. */
  profileCap: string;
  versions: string;
  highlights: string[];
  popular?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    monthly: 0,
    annual: null,
    blurb: 'Every feature, for a handful of profiles.',
    profiles: '5',
    seats: '1',
    storage: '200 MB',
    profileCap: '200 MB',
    versions: '1',
    highlights: ['5 profiles, 1 seat', '200 MB encrypted sync storage', 'No daily launch limits', 'Every feature included'],
  },
  {
    id: 'solo',
    name: 'Solo',
    monthly: 5,
    annual: 3.5,
    blurb: 'For one person running many accounts.',
    profiles: '50',
    seats: '1',
    storage: '2 GB',
    profileCap: '200 MB',
    versions: '5',
    highlights: ['50 profiles, 1 seat', '2 GB encrypted sync storage', 'Last 5 versions of every profile', 'Every feature included'],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthly: 15,
    annual: 10,
    blurb: 'For power users and small crews.',
    profiles: '200',
    seats: '3',
    storage: '10 GB',
    profileCap: '500 MB',
    versions: '5',
    popular: true,
    highlights: ['200 profiles, 3 seats', '10 GB encrypted sync storage', 'A team workspace for up to 3 people', 'Every feature included'],
  },
  {
    id: 'team',
    name: 'Team',
    monthly: 39,
    annual: 29,
    blurb: 'For agencies and teams sharing profiles.',
    profiles: '1,000',
    seats: '10 included',
    storage: '50 GB',
    profileCap: '500 MB',
    versions: '5',
    highlights: ['1,000 profiles, 10 seats included', 'Extra seats $2 a month each', '50 GB encrypted sync storage', 'Every feature included'],
  },
  {
    id: 'scale',
    name: 'Scale',
    monthly: 99,
    annual: 79,
    blurb: 'For large operations.',
    profiles: '5,000',
    seats: 'Unlimited',
    storage: '200 GB',
    profileCap: '500 MB',
    versions: '5',
    highlights: ['5,000 profiles, unlimited seats', '200 GB encrypted sync storage', 'Roles, permissions and audit log', 'Every feature included'],
  },
];

/** Extra seats on the Team plan, US dollars a month each. */
export const TEAM_EXTRA_SEAT = 2;
/** Date the competitor prices on /pricing were taken from public price pages. */
export const PRICES_COMPARED_ON = '4 December 2026';

export const PAID_PLANS_LIVE = false;
