// Products (features overview, /products) strings, English (the original). Markup: src/views/Products.astro.
// de.ts / fr.ts have the same shape (type ProductsStrings). `crumbProducts` and `tabsLabel` are shared by the
// product sub-pages (automation, fingerprints, keel-browser, proxies, sync-teams).

const products = {
  meta: {
    title: 'Features',
    description: 'Everything PassKeel does: isolated browser profiles with consistent fingerprints, Mails with a proxy per mail account, Outreach from your own domain, a proxy library, end-to-end encrypted sync, teams, automation and a local API.',
  },
  crumbProducts: 'Products',
  tabsLabel: 'Screens',
  hero: {
    area: 'Features',
    title: 'Everything you need to run <br class="hidden sm:block" /><span class="grad">many accounts, in one app</span>',
    lead: 'PassKeel is a workspace for people and teams who run many accounts, clients or storefronts. Each browser profile has its own storage, proxy, cookies, extensions and consistent device identity, and runs in Keel, our Chromium-based browser. Each mail account connects through its own proxy or its profile’s network, and Outreach writes to your leads from your own domain.',
    checks: ['Isolated profiles', 'Consistent fingerprints', 'Encrypted sync', 'Free for 5 profiles'],
    tabs: [
      { label: 'Browser profiles', title: 'Your browser profiles', desc: 'Groups, tags, status, proxy and device at a glance.', tag: 'Browser profiles' },
      { label: 'New browser profile', title: 'Create a browser profile', desc: 'A complete, coherent device in one step.', tag: 'New browser profile' },
      { label: 'Extensions', title: 'Extensions per profile', desc: 'From the Chrome Web Store, a .crx file or a folder.', tag: 'Profile editor › Extensions' },
      { label: 'Dark theme', title: 'Dark theme', desc: 'Light, dark, or follow Windows.', tag: 'Settings › Appearance' },
    ],
    pricing: 'See pricing',
  },
  explore: {
    title: 'Explore <span class="grad">by area</span>',
    mails: {
      badge: 'Every plan',
      title: 'Mails',
      text: 'A full mail client inside PassKeel. Every mail account goes through its own proxy or its profile’s network; all inboxes in one list, sign-in codes in one place, alias views, rules, a screener and team mail.',
      link: 'Explore Mails',
    },
    outreach: {
      badge: 'Pro and up',
      title: 'Outreach',
      text: 'Personal cold emails from your own-domain mail accounts, at a steady pace in each lead’s working hours. Stops for anyone who replies or unsubscribes; the replies stay next to the campaign.',
      link: 'Explore Outreach',
    },
    cards: {
      fingerprints: ['Fingerprints', 'One consistent device per profile, generated from real-device rules and kept stable on every computer.'],
      proxies: ['Proxies', 'HTTP, HTTPS and SOCKS5 proxies with names, checks, location lookup and a strict no-direct-fallback rule.'],
      sync: ['Sync & teams', 'Encrypted sync, automatic hand-over, roles, per-profile permissions, sharing and transfers.'],
      automation: ['Automation & API', 'Window synchronizer, no-code recorder and scheduler, local API, SDKs, Puppeteer, Playwright and Selenium.'],
      keel: ['Keel Browser', 'Our own Chromium-based browser: the engine inside PassKeel, and a browser you can install on its own.'],
      security: ['Security', 'Encrypted before upload, secrets protected by Windows, PIN-locked profiles and an activity log.'],
    },
  },
  groups: {
    organise: {
      title: 'Browser profiles',
      items: [
        'Create, edit, clone, delete and restore profiles; deleted profiles stay in the trash for 30 days',
        'Name, group, tags, notes, proxy, start pages and extensions per profile',
        'Templates: save a profile’s setup and create many profiles from it',
        'Bulk actions: create from a template, edit fields, move to a group, assign proxies, open, close, export',
        'Search, filter, sort and choose columns; a command palette (Ctrl+K) to jump anywhere',
        'Last used shows when each profile was last open on this computer; sort by Recently used',
        'A new browser profile opens the PassKeel fingerprint check first, so you see what websites see',
        'Open and Close on every profile row, and Close all to close every open profile with one click',
        'Profiles continue where they left off, with their tabs restored',
        'Close a profile automatically after a period without input',
        'Memory and CPU use of every open profile in the list',
      ],
    },
    cookies: {
      title: 'Cookies, extensions and import',
      items: [
        'Import cookies into an open or closed profile as JSON or Netscape files; export them (with permission, and logged)',
        'Extension library: add from the Chrome Web Store by link or ID, or as a .crx file or unpacked folder',
        'Assign extensions to profiles or whole groups; they install at launch',
        'Import profiles from CSV or Excel files, or from another multi-profile app’s export (name, proxy, cookies, start pages, notes)',
        'Export the profile list as CSV or JSON',
      ],
    },
    privacy: {
      title: 'Privacy and control',
      items: [
        'Lock sensitive profiles with your 6-digit account PIN, asked every time they open',
        'Hide profiles from the list until the PIN is entered',
        'Keep any profile “Only on this computer” so it never uploads',
        'Activity log of every change, open, import and export on this computer',
        'Two-step sign-in (TOTP) for your account',
        'A notification center behind the bell: sync problems, profiles that didn’t open, failed schedules, mail sign-in issues, plan changes and new sign-ins, read on one computer, read on all',
      ],
    },
    diagnostics: {
      title: 'Diagnostics',
      items: [
        'A profile that fails to open explains why and offers a fix, such as “Fix it for me” for invalid settings',
        'Per-profile logs from PassKeel and the browser, viewable in the app',
        'A one-click support bundle with secrets removed',
        'The Microsoft Store keeps the app up to date; browser versions update separately and install side by side',
      ],
    },
  },
  platforms: {
    title: 'Platforms',
    items: [
      ['Windows 10 and 11 (64-bit)', 'Available now in the Microsoft Store. Per-user install, no administrator rights needed.'],
      ['macOS', 'Planned, once the Keel engine ships for macOS. No date yet.'],
      ['Linux desktop', 'Planned. No date yet.'],
    ],
  },
};

export type ProductsStrings = typeof products;
export default products;
