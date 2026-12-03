// Menus, footer columns and the site-search index all come from here, so they never drift apart.

export type Link = { label: string; href: string; desc?: string };
export type Column = { heading: string; href?: string; items: Link[] };

export const PRODUCTS_MENU: Column[] = [
  {
    heading: 'Profiles & fingerprints',
    href: '/products/fingerprints',
    items: [
      { label: 'Consistent fingerprints', href: '/products/fingerprints', desc: 'One believable device per profile' },
      { label: 'Profiles on any computer', href: '/products/fingerprints#any-hardware', desc: 'A profile keeps its identity everywhere' },
      { label: 'Templates, groups and tags', href: '/products#organise', desc: 'Organise hundreds of profiles' },
      { label: 'Cookies and extensions', href: '/products#cookies', desc: 'Import, export, assign per profile' },
    ],
  },
  {
    heading: 'Proxies',
    href: '/products/proxies',
    items: [
      { label: 'Proxy library', href: '/products/proxies', desc: 'HTTP, HTTPS and SOCKS5, named and checked' },
      { label: 'Location matching', href: '/products/proxies#location', desc: 'Time zone, language, geolocation from the exit IP' },
      { label: 'No direct fallback', href: '/products/proxies#kill-switch', desc: 'A dead proxy blocks traffic, never leaks it' },
    ],
  },
  {
    heading: 'Sync & teams',
    href: '/products/sync-teams',
    items: [
      { label: 'Encrypted cloud sync', href: '/products/sync-teams', desc: 'Your profiles on every computer' },
      { label: 'Automatic hand-over', href: '/products/sync-teams#handover', desc: 'Open where you are, it closes elsewhere' },
      { label: 'Teams and permissions', href: '/products/sync-teams#teams', desc: 'Roles, seats, per-profile access' },
      { label: 'Share and transfer', href: '/products/sync-teams#share', desc: 'Give access without passwords' },
    ],
  },
  {
    heading: 'Automation & API',
    href: '/products/automation',
    items: [
      { label: 'Window synchronizer', href: '/products/automation#synchronizer', desc: 'Drive many windows at once' },
      { label: 'No-code recorder', href: '/products/automation#recorder', desc: 'Record, edit, run, schedule' },
      { label: 'Local API and SDKs', href: '/products/automation#api', desc: 'Node.js and Python' },
      { label: 'Puppeteer, Playwright, Selenium', href: '/products/automation#tools', desc: 'Connect your usual tools' },
    ],
  },
];

export const ENGINE_BLOCK: Link = {
  label: 'Keel engine',
  href: '/products/keel-engine',
  desc: 'Our own Chromium-based browser. Settings are applied inside the engine before the first page loads, not patched in afterwards.',
};

export const DOCS_MENU: Link[] = [
  { label: 'Getting started', href: '/docs/getting-started', desc: 'Install, sign up, first profile' },
  { label: 'Local API reference', href: '/docs/local-api', desc: 'Endpoints, keys, automation connections' },
  { label: 'SDKs', href: '/docs/sdks', desc: 'Node.js and Python clients' },
  { label: 'Automation', href: '/docs/automation', desc: 'Recorder, runs, schedules, synchronizer' },
  { label: 'FAQ', href: '/docs/faq', desc: 'Short answers to common questions' },
];

export const LEARN_MENU: Column[] = [
  {
    heading: 'Learn',
    items: [
      { label: 'Documentation', href: '/docs', desc: 'Guides and reference' },
      { label: 'Blog', href: '/blog', desc: 'Product news and how-tos' },
      { label: 'Release notes', href: '/release-notes', desc: 'What changed in each build' },
    ],
  },
  {
    heading: 'Support',
    items: [
      { label: 'Contact support', href: '/support', desc: 'Get help from the team' },
      { label: 'Support policy', href: '/support/policy', desc: 'What we cover and how fast' },
      { label: 'Security', href: '/security', desc: 'How your data is protected' },
      { label: 'Account and sign-in', href: '/account', desc: 'Where your PassKeel account lives' },
    ],
  },
];

export const FOOTER: Column[] = [
  {
    heading: 'Product',
    items: [
      { label: 'Features', href: '/products' },
      { label: 'Fingerprints', href: '/products/fingerprints' },
      { label: 'Proxies', href: '/products/proxies' },
      { label: 'Sync & teams', href: '/products/sync-teams' },
      { label: 'Automation & API', href: '/products/automation' },
      { label: 'Keel engine', href: '/products/keel-engine' },
      { label: 'Download', href: '/download' },
    ],
  },
  {
    heading: 'Docs',
    items: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Getting started', href: '/docs/getting-started' },
      { label: 'Local API', href: '/docs/local-api' },
      { label: 'SDKs', href: '/docs/sdks' },
      { label: 'FAQ', href: '/docs/faq' },
    ],
  },
  {
    heading: 'Learn & Support',
    items: [
      { label: 'Blog', href: '/blog' },
      { label: 'Release notes', href: '/release-notes' },
      { label: 'Support', href: '/support' },
      { label: 'Support policy', href: '/support/policy' },
      { label: 'Security', href: '/security' },
    ],
  },
  {
    heading: 'Pricing',
    items: [
      { label: 'Plans', href: '/pricing' },
      { label: 'Compare plans', href: '/pricing#compare' },
      { label: 'Pricing FAQ', href: '/pricing#faq' },
    ],
  },
  {
    heading: 'Company',
    items: [
      { label: 'About Delta1 Labs', href: 'https://delta1labs.com' },
      { label: 'Contact', href: '/contact' },
      { label: 'Account', href: '/account' },
    ],
  },
  {
    heading: 'Legal',
    items: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms of service', href: '/terms' },
      { label: 'Acceptable use', href: '/aup' },
      { label: 'Telemetry', href: '/telemetry' },
      { label: 'Cookie policy', href: '/cookies' },
    ],
  },
];

// Site search index (rendered to /search-index.json). Keep one entry per page; keywords help short queries.
export type SearchEntry = { title: string; href: string; desc: string; section: string; keywords?: string };

export const SEARCH: SearchEntry[] = [
  { title: 'Home', href: '/', section: 'PassKeel', desc: 'Run many isolated browser profiles side by side on Windows.', keywords: 'antidetect anti-detect multi account browser profile manager' },
  { title: 'Features', href: '/products', section: 'Product', desc: 'Everything PassKeel does, in one place.', keywords: 'features overview templates groups tags cookies extensions pin hidden' },
  { title: 'Fingerprints', href: '/products/fingerprints', section: 'Product', desc: 'Consistent device identity per profile: user agent, screen, GPU, fonts, time zone, language.', keywords: 'fingerprint user agent client hints webgl webgpu gpu fonts canvas screen' },
  { title: 'Proxies', href: '/products/proxies', section: 'Product', desc: 'HTTP, HTTPS and SOCKS5 proxy library with checks, names and location lookup.', keywords: 'proxy socks5 http https check import location kill switch' },
  { title: 'Sync & teams', href: '/products/sync-teams', section: 'Product', desc: 'Encrypted cloud sync, automatic hand-over, teams, sharing and transfers.', keywords: 'sync cloud encrypted team seats roles share transfer hand-over handover' },
  { title: 'Automation & API', href: '/products/automation', section: 'Product', desc: 'Window synchronizer, no-code recorder, local API, SDKs and CDP/WebDriver bridge.', keywords: 'automation api sdk puppeteer playwright selenium synchronizer recorder schedule rpa' },
  { title: 'Keel engine', href: '/products/keel-engine', section: 'Product', desc: 'The Chromium-based browser engine inside PassKeel.', keywords: 'keel chromium engine browser managed mode' },
  { title: 'Pricing', href: '/pricing', section: 'Pricing', desc: 'Free, Solo and Team plans compared.', keywords: 'price plan free solo team seats storage cost' },
  { title: 'Download', href: '/download', section: 'Download', desc: 'PassKeel for Windows 10 and 11 (64-bit).', keywords: 'download installer windows setup exe sha-256 system requirements' },
  { title: 'Documentation', href: '/docs', section: 'Docs', desc: 'Guides and reference for PassKeel.', keywords: 'docs help guide' },
  { title: 'Getting started', href: '/docs/getting-started', section: 'Docs', desc: 'Install PassKeel, create an account and open your first profile.', keywords: 'install sign up first profile proxy import' },
  { title: 'Local API reference', href: '/docs/local-api', section: 'Docs', desc: 'The HTTP API on 127.0.0.1, API keys, endpoints and automation connections.', keywords: 'api key x-api-key openapi endpoint port 50325 websocket events' },
  { title: 'SDKs', href: '/docs/sdks', section: 'Docs', desc: 'Python and Node.js clients for the local API.', keywords: 'sdk python node javascript typescript client' },
  { title: 'Automation guide', href: '/docs/automation', section: 'Docs', desc: 'Recorder, runs across profiles, schedules and the window synchronizer.', keywords: 'recorder schedule cron run csv variables synchronizer' },
  { title: 'FAQ', href: '/docs/faq', section: 'Docs', desc: 'Short answers to common questions.', keywords: 'faq questions detect ban macos linux offline' },
  { title: 'Support', href: '/support', section: 'Support', desc: 'Get help, send a support bundle, contact the team.', keywords: 'help support bundle contact logs crash' },
  { title: 'Support policy', href: '/support/policy', section: 'Support', desc: 'What support covers and how quickly we answer.', keywords: 'support policy response time sla' },
  { title: 'Release notes', href: '/release-notes', section: 'Learn', desc: 'What changed in each PassKeel build.', keywords: 'changelog release notes version trial' },
  { title: 'Blog', href: '/blog', section: 'Learn', desc: 'Product news and how-tos.', keywords: 'blog news' },
  { title: 'Security', href: '/security', section: 'Company', desc: 'How PassKeel protects your profiles, keys and account.', keywords: 'security encryption escrow vulnerability report two-step totp pin' },
  { title: 'Contact', href: '/contact', section: 'Company', desc: 'Reach the PassKeel team.', keywords: 'contact email sales' },
  { title: 'Account and sign-in', href: '/account', section: 'Company', desc: 'You sign in inside the PassKeel app; there is no web portal.', keywords: 'account sign in login password reset forgot' },
  { title: 'Privacy policy', href: '/privacy', section: 'Legal', desc: 'What we collect and why.', keywords: 'privacy gdpr data' },
  { title: 'Terms of service', href: '/terms', section: 'Legal', desc: 'The terms for using PassKeel.', keywords: 'terms conditions' },
  { title: 'Acceptable use policy', href: '/aup', section: 'Legal', desc: 'What PassKeel must not be used for.', keywords: 'aup acceptable use fraud abuse usage policy' },
  { title: 'Telemetry', href: '/telemetry', section: 'Legal', desc: 'The one launch ping the app sends, and how to turn it off.', keywords: 'telemetry opt out PASSKEEL_NO_TELEMETRY' },
  { title: 'Cookie policy', href: '/cookies', section: 'Legal', desc: 'Cookies and local storage on this website.', keywords: 'cookies localstorage analytics' },
];
