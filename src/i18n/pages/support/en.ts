// Support page strings, English (the original). Markup: src/views/Support.astro. de.ts / fr.ts have the same shape.
// Links in lists are [label, English path]; the view localises the path. {download}, {moving} and {winget} in
// text are filled in by the view.

const support = {
  meta: {
    title: 'Support',
    description: 'Get help with PassKeel and the Keel browser: search the docs, send a support bundle, or contact the team.',
  },
  hero: {
    eyebrow: 'Learn & support',
    title: 'How can we <span class="grad">help you?</span>',
    lead: 'Documentation, getting started guides, release notes and support contacts for PassKeel and the Keel browser. We read every message.',
    searchLabel: 'Search PassKeel help',
    searchPlaceholder: 'Search help, e.g. proxy, sync, Selenium',
    searchButton: 'Search',
    /** The e-mail subject of the support links (URL-encoded). */
    mailSubject: 'PassKeel%20support',
    quick: { mail: 'E-mail support', start: 'Getting started', downloads: 'Downloads' },
  },
  docs: {
    eyebrow: 'Documentation',
    title: 'Help documentation',
    lead: 'Choose a product to get started with guides and reference.',
    groups: [
      { title: 'PassKeel', links: [['Getting started', '/docs/getting-started'], ['Local API reference', '/docs/local-api'], ['SDKs', '/docs/sdks'], ['Automation', '/docs/automation'], ['FAQ', '/docs/faq'], ['All features', '/products']] },
      { title: 'Keel Browser', links: [['Overview', '/products/keel-browser'], ['System requirements', '/products/keel-browser#requirements'], ['Download Keel', '/download#keel'], ['Release notes', '/release-notes#keel']] },
      { title: 'Account and data', links: [['Manage plan', '/account'], ['Security', '/security'], ['Privacy policy', '/privacy'], ['Telemetry', '/telemetry']] },
      { title: 'Policies', links: [['Support policy', '/support/policy'], ['Acceptable use', '/aup'], ['Terms of service', '/terms'], ['Cookie policy', '/cookies']] },
    ],
  },
  bundle: {
    eyebrow: 'Fastest help',
    title: 'Send a <span class="grad">support bundle</span>',
    text: 'In PassKeel, open the <b class="text-ink">Logs</b> page (or a profile’s <b class="text-ink">Show log</b>) and choose <b class="text-ink">Create a support bundle</b>. It is a zip file with system details, PassKeel and browser logs and crash reports, with API keys, tokens, passwords and proxy credentials removed.',
    attach: 'Attach it to your e-mail to {mail}',
    version: '<b class="text-ink">Settings › About › Copy version details</b> copies five lines: app, background service, browser, plan and Windows build',
    abuse: 'Abuse reports go to {abuse}',
    button: 'E-mail support',
    shotTitle: 'PassKeel · Logs',
    shotNote: 'Secrets removed',
  },
  fixes: {
    eyebrow: 'Common fixes',
    title: 'Quick answers first',
    lead: 'The problems people ask about most, and what to do.',
    items: [
      { q: 'A profile won’t open', a: 'Read the dialog: it names the cause and offers a fix (“Fix it for me”, “Edit proxy”, “Retry”). Details hold the browser’s exit code and log.' },
      { q: '“Open on another computer”', a: 'Ask for it: your own computer hands it over at once; a teammate’s does when they close it or after 10 minutes without input.' },
      { q: 'Proxy check fails', a: 'Check the address format and credentials on the Proxies screen, then Check again. Some providers allow only listed IP addresses.' },
      { q: 'Profiles missing on a new computer', a: 'Make sure you are signed in to the same account; PassKeel checks for new profiles shortly after start and every 5 minutes, or use “Check for new profiles”.' },
      { q: 'Where do I download PassKeel?', a: 'From the Microsoft Store: use the Download from the Microsoft Store badge on the <a class="link" href="{download}">download page</a>, or run <code>{winget}</code>. The Store installs updates automatically. Installed it with the earlier setup program? See <a class="link" href="{moving}">moving to the Store version</a>.' },
    ],
  },
  resources: {
    eyebrow: 'Resources',
    title: 'Learn and <span class="grad">support resources</span>',
    learn: { title: 'Learn', links: [['Documentation', '/docs'], ['Blog', '/blog'], ['Release notes', '/release-notes'], ['FAQ', '/docs/faq']] },
    essentials: { title: 'Support essentials', links: [['Contact us', '/contact'], ['Support policy', '/support/policy'], ['Security', '/security'], ['Manage plan', '/account']] },
    downloads: { title: 'Downloads', links: [['PassKeel for Windows', '/download'], ['Keel Browser', '/download#keel'], ['System requirements', '/download#requirements'], ['All builds', '/release-notes']] },
  },
};

export type SupportStrings = typeof support;
export default support;
