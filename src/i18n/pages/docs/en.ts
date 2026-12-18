// /docs (the documentation home) strings, English (the original). Markup: src/views/DocsHome.astro. de.ts /
// fr.ts have the same shape (type DocsHomeStrings). Values may contain the same HTML tags as here. Page titles
// and descriptions come from the docs pages themselves; section headings from docsNav.* in src/i18n/<locale>.ts.

const docsHome = {
  meta: {
    title: 'Documentation',
    description: 'PassKeel documentation: install, profiles and fingerprints, proxies, cloud sync, teams, automation, the local API, troubleshooting and FAQ.',
  },
  hero: {
    eyebrow: 'Docs',
    title: 'PassKeel <span class="grad">documentation</span>',
    lead: 'Install PassKeel, set up profiles and proxies, sync and share them, and automate them from your own scripts.',
    crumb: 'Docs',
  },
  search: { label: 'Search the docs', placeholder: 'Search docs…', button: 'Search' },
  start: {
    eyebrow: 'Start here',
    title: 'Your first profile <span class="grad">in ten minutes</span>',
    shotTitle: 'New browser profile',
  },
  guides: {
    eyebrow: 'Guides',
    title: 'Everything PassKeel does, <span class="grad">step by step</span>',
  },
  dev: {
    eyebrow: 'For developers',
    title: 'Automate with <span class="grad">the local API</span>',
    text: 'Create an API key in the app, then use the Python or Node.js SDK, or connect Puppeteer, Playwright or Selenium to any profile. Every endpoint is listed in the reference.',
    shotTitle: 'Settings · API',
    guide: 'Local API guide',
    reference: 'Endpoint reference',
    sdks: 'SDKs',
  },
  help: {
    troubleshooting: { title: 'Troubleshooting', text: 'The messages PassKeel shows, what they mean and how to fix them.' },
    faq: { title: 'FAQ', text: 'Short answers about sync, fingerprints, proxies, plans and platforms.' },
    releaseNotes: { title: 'Release notes', text: 'What changed in each PassKeel and Keel build.' },
  },
};

export type DocsHomeStrings = typeof docsHome;
export default docsHome;
