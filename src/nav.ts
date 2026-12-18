// Menus, footer columns and the site-search index all come from here, so they never drift apart.
// Labels are UI strings (src/i18n/<locale>.ts, keys nav.* and sx.*); getNav(locale) returns every menu in a
// language with its links pointing at that language's pages where they exist (English otherwise).
// The English constants below (PASSKEEL_MENU, ...) are getNav('en') for older call sites.
import { t as tr, localizePath, type Locale, type UiKey } from './i18n';

export type Link = { label: string; href: string; desc?: string };
export type Column = { heading: string; href?: string; items: Link[] };
export type SearchEntry = { title: string; href: string; desc: string; section: string; keywords?: string };

// Site search index entries (rendered to /search-index.json and /<locale>/search-index.json). One entry per page;
// title, description and keywords are sx.<id>.t / .d / .k, the section is sx.section.<section>.
const SEARCH_PAGES: [id: string, href: string, section: string][] = [
  ['home', '/', 'passkeel'],
  ['products', '/products', 'passkeel'],
  ['fingerprints', '/products/fingerprints', 'passkeel'],
  ['mails', '/products/mails', 'passkeel'],
  ['outreach', '/products/outreach', 'passkeel'],
  ['proxies', '/products/proxies', 'passkeel'],
  ['proxyChecker', '/proxy-checker', 'passkeel'],
  ['syncTeams', '/products/sync-teams', 'passkeel'],
  ['automation', '/products/automation', 'passkeel'],
  ['keel', '/products/keel-browser', 'keel'],
  ['downloadKeel', '/download#keel', 'keel'],
  ['pricing', '/pricing', 'pricing'],
  ['download', '/download', 'download'],
  ['docs', '/docs', 'docs'],
  ['gettingStarted', '/docs/getting-started', 'docs'],
  ['localApi', '/docs/local-api', 'docs'],
  ['sdks', '/docs/sdks', 'docs'],
  ['automationDocs', '/docs/automation', 'docs'],
  ['faq', '/docs/faq', 'docs'],
  ['support', '/support', 'support'],
  ['supportPolicy', '/support/policy', 'support'],
  ['releaseNotes', '/release-notes', 'learn'],
  ['blog', '/blog', 'learn'],
  ['security', '/security', 'company'],
  ['contact', '/contact', 'company'],
  ['account', '/account', 'company'],
  ['privacy', '/privacy', 'legal'],
  ['terms', '/terms', 'legal'],
  ['aup', '/aup', 'legal'],
  ['telemetry', '/telemetry', 'legal'],
  ['cookies', '/cookies', 'legal'],
];

export function getNav(locale: Locale) {
  const t = (k: UiKey) => tr(locale, k);
  const lp = (href: string) => localizePath(href, locale);
  const link = (label: UiKey, href: string, desc?: UiKey): Link => ({ label: t(label), href: lp(href), ...(desc ? { desc: t(desc) } : {}) });

  // Products mega menu: one box per product (PassKeel, Keel Browser), like a product-line column layout.
  const PASSKEEL_MENU: { lead: Link; areas: Link[]; more: Link[] } = {
    lead: { label: 'PassKeel', href: lp('/products'), desc: t('nav.pk.desc') },
    areas: [
      link('nav.mails', '/products/mails', 'nav.mails.desc'),
      link('nav.outreach', '/products/outreach', 'nav.outreach.desc'),
      link('nav.fingerprints', '/products/fingerprints', 'nav.fingerprints.desc'),
      link('nav.proxies', '/products/proxies', 'nav.proxies.desc'),
      link('nav.syncTeams', '/products/sync-teams', 'nav.syncTeams.desc'),
      link('nav.automation', '/products/automation', 'nav.automation.desc'),
    ],
    more: [
      link('nav.templates', '/products#organise'),
      link('nav.cookiesExt', '/products#cookies'),
      link('nav.pinLocked', '/products#privacy'),
      link('nav.security', '/security'),
    ],
  };

  const KEEL_MENU: { lead: Link; items: Link[] } = {
    lead: { label: 'Keel Browser', href: lp('/products/keel-browser'), desc: t('nav.keel.desc') },
    items: [
      link('nav.memorySaver', '/products/keel-browser#memory', 'nav.memorySaver.desc'),
      link('nav.quieter', '/products/keel-browser#privacy', 'nav.quieter.desc'),
      link('nav.insidePk', '/products/keel-browser#engine', 'nav.insidePk.desc'),
      link('nav.downloadKeel', '/download#keel', 'nav.downloadKeel.desc'),
    ],
  };

  const DOCS_MENU: Link[] = [
    link('nav.gettingStarted', '/docs/getting-started', 'nav.gettingStarted.desc'),
    link('nav.localApiRef', '/docs/local-api', 'nav.localApiRef.desc'),
    link('nav.sdks', '/docs/sdks', 'nav.sdks.desc'),
    link('nav.automationDocs', '/docs/automation', 'nav.automationDocs.desc'),
    link('nav.faq', '/docs/faq', 'nav.faq.desc'),
  ];

  const LEARN_MENU: Column[] = [
    {
      heading: t('nav.learn'),
      items: [
        link('nav.documentation', '/docs', 'nav.documentation.desc'),
        link('nav.blog', '/blog', 'nav.blog.desc'),
        link('nav.releaseNotes', '/release-notes', 'nav.releaseNotes.desc'),
      ],
    },
    {
      heading: t('nav.support'),
      items: [
        link('nav.contactSupport', '/support', 'nav.contactSupport.desc'),
        link('nav.supportPolicy', '/support/policy', 'nav.supportPolicy.desc'),
        link('nav.security', '/security', 'nav.security.desc'),
        link('nav.managePlan', '/account', 'nav.managePlan.desc'),
      ],
    },
  ];

  const FOOTER: Column[] = [
    {
      heading: t('nav.products'),
      items: [
        { label: 'PassKeel', href: lp('/products') },
        link('nav.mails', '/products/mails'),
        link('nav.outreach', '/products/outreach'),
        link('nav.fingerprints', '/products/fingerprints'),
        link('nav.proxies', '/products/proxies'),
        link('nav.proxyChecker', '/proxy-checker'),
        link('nav.syncTeams', '/products/sync-teams'),
        link('nav.automation', '/products/automation'),
        { label: 'Keel Browser', href: lp('/products/keel-browser') },
        link('nav.download', '/download'),
      ],
    },
    {
      heading: t('nav.docs'),
      items: [
        link('nav.documentation', '/docs'),
        link('nav.gettingStarted', '/docs/getting-started'),
        link('nav.localApi', '/docs/local-api'),
        link('nav.sdks', '/docs/sdks'),
        link('nav.faq', '/docs/faq'),
      ],
    },
    {
      heading: t('nav.learnSupport'),
      items: [
        link('nav.blog', '/blog'),
        link('nav.releaseNotes', '/release-notes'),
        link('nav.support', '/support'),
        link('nav.supportPolicy', '/support/policy'),
        link('nav.security', '/security'),
      ],
    },
    {
      heading: t('nav.pricing'),
      items: [
        link('nav.plans', '/pricing'),
        link('nav.comparePlans', '/pricing#compare'),
        link('nav.howWeCompare', '/pricing#how-we-compare'),
        link('nav.pricingFaq', '/pricing#faq'),
      ],
    },
    {
      heading: t('nav.company'),
      items: [
        link('nav.about', '/blog/introducing-passkeel'),
        link('nav.contact', '/contact'),
        link('nav.managePlan', '/account'),
      ],
    },
  ];

  const LEGAL: Link[] = [
    link('nav.privacy', '/privacy'),
    link('nav.terms', '/terms'),
    link('nav.aup', '/aup'),
    link('nav.telemetry', '/telemetry'),
    link('nav.cookies', '/cookies'),
    { label: t('nav.sitemap'), href: '/sitemap-index.xml' },
  ];

  const SEARCH: SearchEntry[] = SEARCH_PAGES.map(([id, href, section]) => ({
    title: t(`sx.${id}.t` as UiKey),
    href: lp(href),
    section: t(`sx.section.${section}` as UiKey),
    desc: t(`sx.${id}.d` as UiKey),
    keywords: t(`sx.${id}.k` as UiKey),
  }));

  return { PASSKEEL_MENU, KEEL_MENU, DOCS_MENU, LEARN_MENU, FOOTER, LEGAL, SEARCH };
}

const EN = getNav('en');
export const { PASSKEEL_MENU, KEEL_MENU, DOCS_MENU, LEARN_MENU, FOOTER, LEGAL, SEARCH } = EN;
