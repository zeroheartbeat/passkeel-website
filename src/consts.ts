// Central site configuration. Everything a release or the owner needs to change lives here.

export const SITE = {
  name: 'PassKeel',
  company: 'Delta1 Labs',
  companyUrl: 'https://delta1labs.com',
  url: 'https://passkeel.com',
  tagline: 'Many browser profiles. One calm workspace.',
  description:
    'PassKeel is a Windows app for running many isolated browser profiles side by side, each with its own consistent fingerprint, proxy, cookies and extensions, powered by Keel, our own Chromium-based browser.',
  // Contact addresses. support@delta1labs.com is Delta1 Labs' working support inbox; privacy@ and abuse@
  // are the addresses the app and its privacy notice already name (owner: make sure both mailboxes exist).
  support: 'support@delta1labs.com',
  sales: 'support@delta1labs.com',
  privacy: 'privacy@passkeel.com',
  abuse: 'abuse@passkeel.com',
  security: 'support@delta1labs.com',
  github: '', // empty = no social row (no public PassKeel GitHub page yet)
};

// ---------------------------------------------------------------------------------------------
// INSTALLER: bump these three lines on a new release (version label, direct file URL, SHA-256).
// The SHA-256 is optional; when empty the download page points to the release notes for it.
// ---------------------------------------------------------------------------------------------
export const INSTALLER = {
  version: '0.2.0 (trial 18)',
  url: 'https://github.com/zeroheartbeat/passkeel-downloads/releases/download/trial18/PassKeel-0.2.0-trial18-setup.exe',
  sha256: 'a3314f6395edac581b6290ca311f4dfd132778b59c2c3fce1f3aa1dae63362da',
  sizeMb: 220,
  releasesUrl: 'https://github.com/zeroheartbeat/passkeel-downloads/releases',
  platform: 'win-x64',
};

// ---------------------------------------------------------------------------------------------
// KEEL_INSTALLER: the standalone Keel browser (preview). Same fields as INSTALLER; product slug 'keel'.
// ---------------------------------------------------------------------------------------------
export const KEEL_INSTALLER = {
  version: '160.0.8180.0 r3.1',
  url: 'https://github.com/zeroheartbeat/passkeel-downloads/releases/download/keel-r3.1/Keel-160.0.8180.0-r3.1-setup.exe',
  sha256: '024b6a1f25c42c58097a8fbd84239b9216558820bee96e694faef90986075b60',
  sizeMb: 153,
  releasesUrl: 'https://github.com/zeroheartbeat/passkeel-downloads/releases',
  platform: 'win-x64',
};

// Download logging (mirrors delta1labs-site). The Delta1 telemetry gateway records a download_events row
// and 302s to the file. Because its file map can be stale, buttons link DIRECTLY to the installer URL and a
// GET beacon to DOWNLOAD_ENDPOINT (redirect: 'manual') records the download. Each button carries its product
// slug (data-dl-product): 'passkeel' or 'keel'. See components/DownloadScript.astro.
export const PRODUCT_SLUG = 'passkeel';
export const KEEL_PRODUCT_SLUG = 'keel';
export const DOWNLOAD_ENDPOINT = 'https://telemetry.delta1labs.com/download';

// Analytics. EMPTY = that tracker is off and no script is injected (and no cookie notice is shown).
// Owner: create a GA4 property and a Clarity project for passkeel.com and paste the IDs here.
// Never reuse Delta1 Labs' IDs.
// gtm: the site's Google Tag Manager container (owner, 3 Dec 2026). GA4 and other tags are configured inside
// GTM, so ga4 stays empty unless a tag is wanted outside it.
export const ANALYTICS = {
  gtm: 'GTM-WNSFJRQ8',
  ga4: '', // e.g. 'G-XXXXXXXXXX'
  clarity: '', // e.g. 'abcd1234ef'
};
export const ANALYTICS_ON = Boolean(ANALYTICS.gtm || ANALYTICS.ga4 || ANALYTICS.clarity);

// Plans (from passkeel-dev server/src/config.rs; prices are placeholders, checkout is not live yet).
export type Plan = {
  id: string;
  name: string;
  price: number;
  blurb: string;
  profiles: string;
  seats: string;
  syncCap: string;
  storage: string;
  versions: string;
  highlights: string[];
  best?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    blurb: 'Try PassKeel with a few profiles.',
    profiles: '3',
    seats: '1',
    syncCap: '200 MB',
    storage: '1 GB',
    versions: '1',
    highlights: [
      '3 profiles, 1 seat',
      'Encrypted cloud sync between your computers',
      'Proxies, fingerprints, cookies and extensions',
      'Local API, Puppeteer, Playwright and Selenium',
      'No-code automation, one profile at a time',
    ],
  },
  {
    id: 'solo',
    name: 'Solo',
    price: 9,
    blurb: 'For one person running many accounts.',
    profiles: '100',
    seats: '1',
    syncCap: '200 MB',
    storage: '20 GB',
    versions: '5',
    best: true,
    highlights: [
      '100 profiles, 1 seat',
      '20 GB encrypted cloud storage',
      'Last 5 versions of every profile',
      'Window synchronizer',
      'Automation across many profiles, with schedules',
      'Share profiles with other PassKeel accounts',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    price: 49,
    blurb: 'For agencies and teams sharing profiles.',
    profiles: '1,000',
    seats: '10',
    syncCap: '500 MB',
    storage: '200 GB',
    versions: '5',
    highlights: [
      '1,000 profiles, 10 seats',
      '200 GB encrypted cloud storage',
      'Roles and per-profile permissions',
      'Audit log for owners and admins',
      'Everything in Solo',
    ],
  },
];

export const PAID_PLANS_LIVE = false;
