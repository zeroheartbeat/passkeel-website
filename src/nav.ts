// Menus, footer columns and the site-search index all come from here, so they never drift apart.
import { KEEL_INSTALLER } from './consts';

export type Link = { label: string; href: string; desc?: string };
export type Column = { heading: string; href?: string; items: Link[] };

// Products mega menu: one box per product (PassKeel, Keel Browser), like a product-line column layout.
export const PASSKEEL_MENU: { lead: Link; areas: Link[]; more: Link[] } = {
  lead: { label: 'PassKeel', href: '/products', desc: 'Browser profile manager for Windows' },
  areas: [
    { label: 'Fingerprints', href: '/products/fingerprints', desc: 'One consistent device per profile' },
    { label: 'Proxies', href: '/products/proxies', desc: 'Named, checked, location-matched' },
    { label: 'Sync & teams', href: '/products/sync-teams', desc: 'Encrypted sync, roles, sharing' },
    { label: 'Automation & API', href: '/products/automation', desc: 'Synchronizer, recorder, local API' },
  ],
  more: [
    { label: 'Templates & bulk actions', href: '/products#organise' },
    { label: 'Cookies & extensions', href: '/products#cookies' },
    { label: 'PIN-locked profiles', href: '/products#privacy' },
    { label: 'Security', href: '/security' },
  ],
};

export const KEEL_MENU: { lead: Link; items: Link[] } = {
  lead: { label: 'Keel Browser', href: '/products/keel-browser', desc: 'Our Chromium 160-based browser' },
  items: [
    { label: 'Memory Saver', href: '/products/keel-browser#memory', desc: 'Sleeping tabs, on by default' },
    { label: 'Quieter by default', href: '/products/keel-browser#privacy', desc: 'Gemini, Lens, Shopping and Topics off' },
    { label: 'Inside PassKeel', href: '/products/keel-browser#engine', desc: 'Keel Engine, managed mode' },
    { label: 'Download Keel', href: '/download#keel', desc: KEEL_INSTALLER.preview ? 'Windows 10 and 11, preview' : 'Windows 10 and 11, free' },
  ],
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
      { label: 'Release notes', href: '/release-notes', desc: 'PassKeel and Keel builds' },
      { label: 'Fingerprint test', href: '/fingerprint-check', desc: 'Free browser fingerprint & leak check' },
      { label: 'Proxy checker', href: '/proxy-checker', desc: 'Check proxies safely, in bulk' },
    ],
  },
  {
    heading: 'Support',
    items: [
      { label: 'Contact support', href: '/support', desc: 'Get help from the team' },
      { label: 'Support policy', href: '/support/policy', desc: 'What we cover and how fast' },
      { label: 'Security', href: '/security', desc: 'How your data is protected' },
      { label: 'Manage plan', href: '/account', desc: 'Change or cancel your subscription' },
    ],
  },
];

export const FOOTER: Column[] = [
  {
    heading: 'Products',
    items: [
      { label: 'PassKeel', href: '/products' },
      { label: 'Fingerprints', href: '/products/fingerprints' },
      { label: 'Proxies', href: '/products/proxies' },
      { label: 'Proxy checker', href: '/proxy-checker' },
      { label: 'Fingerprint test', href: '/fingerprint-check' },
      { label: 'Sync & teams', href: '/products/sync-teams' },
      { label: 'Automation & API', href: '/products/automation' },
      { label: 'Keel Browser', href: '/products/keel-browser' },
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
      { label: 'How we compare', href: '/pricing#how-we-compare' },
      { label: 'Pricing FAQ', href: '/pricing#faq' },
    ],
  },
  {
    heading: 'Company',
    items: [
      { label: 'About PassKeel', href: '/blog/introducing-passkeel' },
      { label: 'Contact', href: '/contact' },
      { label: 'Manage plan', href: '/account' },
    ],
  },
];

export const LEGAL: Link[] = [
  { label: 'Privacy policy', href: '/privacy' },
  { label: 'Terms of service', href: '/terms' },
  { label: 'Acceptable use', href: '/aup' },
  { label: 'Telemetry', href: '/telemetry' },
  { label: 'Cookie policy', href: '/cookies' },
  { label: 'Sitemap', href: '/sitemap-index.xml' },
];

// Site search index (rendered to /search-index.json). Keep one entry per page; keywords help short queries.
export type SearchEntry = { title: string; href: string; desc: string; section: string; keywords?: string };

export const SEARCH: SearchEntry[] = [
  { title: 'Home', href: '/', section: 'PassKeel', desc: 'Run many isolated browser profiles side by side on Windows.', keywords: 'antidetect anti-detect multi account browser profile manager' },
  { title: 'PassKeel features', href: '/products', section: 'PassKeel', desc: 'Everything PassKeel does, in one place.', keywords: 'features overview templates groups tags cookies extensions pin hidden' },
  { title: 'Fingerprints', href: '/products/fingerprints', section: 'PassKeel', desc: 'Consistent device identity per profile: user agent, screen, GPU, fonts, time zone, language.', keywords: 'fingerprint user agent client hints webgl webgpu gpu fonts canvas screen' },
  { title: 'Proxies', href: '/products/proxies', section: 'PassKeel', desc: 'HTTP, HTTPS and SOCKS5 proxy library with checks, names and location lookup.', keywords: 'proxy socks5 http https check import location kill switch' },
  { title: 'Fingerprint & leak test', href: '/fingerprint-check', section: 'PassKeel', desc: 'Free browser fingerprint and leak test: IP, time zone, language, WebRTC, canvas, WebGL, webdriver, Client Hints.', keywords: 'fingerprint test leak webrtc canvas webgl webdriver browserleaks pixelscan timezone check' },
  { title: 'Proxy checker', href: '/proxy-checker', section: 'PassKeel', desc: 'How to check HTTP, HTTPS and SOCKS5 proxies in bulk, safely, on your own computer.', keywords: 'proxy checker bulk socks5 http online test anonymity alive latency' },
  { title: 'Sync & teams', href: '/products/sync-teams', section: 'PassKeel', desc: 'Encrypted cloud sync, automatic hand-over, teams, sharing and transfers.', keywords: 'sync cloud encrypted team seats roles share transfer hand-over handover' },
  { title: 'Automation & API', href: '/products/automation', section: 'PassKeel', desc: 'Window synchronizer, no-code recorder, local API, SDKs and CDP/WebDriver bridge.', keywords: 'automation api sdk puppeteer playwright selenium synchronizer recorder schedule rpa' },
  { title: 'Keel Browser', href: '/products/keel-browser', section: 'Keel Browser', desc: 'Our Chromium 160-based browser for Windows, and the engine inside PassKeel.', keywords: 'keel chromium browser engine memory saver sleeping tabs discard managed mode download' },
  { title: 'Download Keel', href: '/download#keel', section: 'Keel Browser', desc: `Keel browser${KEEL_INSTALLER.preview ? ' preview' : ''} for Windows 10 and 11 (64-bit).`, keywords: 'keel download installer setup exe sha-256' },
  { title: 'Pricing', href: '/pricing', section: 'Pricing', desc: 'Free, Solo, Pro, Team and Scale plans compared; every feature on every plan. 50 profiles for $5.', keywords: 'price plan free solo pro team scale seats storage cost yearly annual monthly launch pricing compare adspower gologin multilogin octo dolphin' },
  { title: 'Download', href: '/download', section: 'Download', desc: 'PassKeel and Keel Browser for Windows 10 and 11 (64-bit).', keywords: 'download installer windows setup exe sha-256 system requirements' },
  { title: 'Documentation', href: '/docs', section: 'Docs', desc: 'Guides and reference for PassKeel.', keywords: 'docs help guide' },
  { title: 'Getting started', href: '/docs/getting-started', section: 'Docs', desc: 'Install PassKeel, create an account and open your first profile.', keywords: 'install sign up first profile proxy import' },
  { title: 'Local API reference', href: '/docs/local-api', section: 'Docs', desc: 'The HTTP API on 127.0.0.1, API keys, endpoints and automation connections.', keywords: 'api key x-api-key openapi endpoint port 50325 websocket events' },
  { title: 'SDKs', href: '/docs/sdks', section: 'Docs', desc: 'Python and Node.js clients for the local API.', keywords: 'sdk python node javascript typescript client' },
  { title: 'Automation guide', href: '/docs/automation', section: 'Docs', desc: 'Recorder, runs across profiles, schedules and the window synchronizer.', keywords: 'recorder schedule cron run csv variables synchronizer' },
  { title: 'FAQ', href: '/docs/faq', section: 'Docs', desc: 'Short answers to common questions.', keywords: 'faq questions detect ban macos linux offline' },
  { title: 'Support', href: '/support', section: 'Support', desc: 'Get help, send a support bundle, contact the team.', keywords: 'help support bundle contact logs crash' },
  { title: 'Support policy', href: '/support/policy', section: 'Support', desc: 'What support covers and how quickly we answer.', keywords: 'support policy response time sla' },
  { title: 'Release notes', href: '/release-notes', section: 'Learn', desc: 'What changed in each PassKeel and Keel build.', keywords: 'changelog release notes version earlier test builds trial keel' },
  { title: 'Blog', href: '/blog', section: 'Learn', desc: 'Product news and how-tos.', keywords: 'blog news' },
  { title: 'Security', href: '/security', section: 'Company', desc: 'How PassKeel protects your profiles, keys and account.', keywords: 'security encryption escrow vulnerability report two-step totp pin' },
  { title: 'Contact', href: '/contact', section: 'Company', desc: 'Reach the PassKeel team.', keywords: 'contact email sales' },
  { title: 'Manage your plan', href: '/account', section: 'Company', desc: 'Your plan follows the e-mail you pay with; change or cancel it in Polar’s customer portal.', keywords: 'account plan billing subscription cancel change invoice portal' },
  { title: 'Privacy policy', href: '/privacy', section: 'Legal', desc: 'What we collect and why.', keywords: 'privacy gdpr data' },
  { title: 'Terms of service', href: '/terms', section: 'Legal', desc: 'The terms for using PassKeel.', keywords: 'terms conditions' },
  { title: 'Acceptable use policy', href: '/aup', section: 'Legal', desc: 'What PassKeel must not be used for.', keywords: 'aup acceptable use fraud abuse usage policy' },
  { title: 'Telemetry', href: '/telemetry', section: 'Legal', desc: 'The one launch ping the app sends, and how to turn it off.', keywords: 'telemetry opt out PASSKEEL_NO_TELEMETRY' },
  { title: 'Cookie policy', href: '/cookies', section: 'Legal', desc: 'Cookies and local storage on this website.', keywords: 'cookies localstorage analytics' },
];
