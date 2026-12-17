// Home page strings, English (the original). Markup: src/views/Home.astro. de.ts / fr.ts have the same shape
// (type HomeStrings). Values may contain the same HTML tags as here; links inside text use {href} paths that
// Home.astro passes through lp() — keep them as written.

const home = {
  meta: {
    description: 'PassKeel runs many isolated browser profiles on Windows, each with its own consistent fingerprint, proxy, cookies and extensions, on Keel, our Chromium-based browser. Encrypted sync, teams, automation. Free for 5 profiles; 50 profiles for $7.',
  },
  hero: {
    badge: 'Browser profile manager for Windows · free for 5 profiles',
    title: 'Many browser profiles,<br class="hidden sm:block" /> <span class="grad">each its own device</span>',
    lead: 'Run separate accounts side by side without sessions mixing. Every profile gets its own <b class="font-semibold text-ink">consistent fingerprint, proxy, cookies and extensions</b>, syncs encrypted between your computers, and runs in Keel, our own Chromium-based browser.',
    facts: [
      '<b class="font-semibold text-text">5</b> free profiles',
      '<b class="font-semibold text-text">Chromium 160</b> engine',
      '<b class="font-semibold text-text">HTTP, HTTPS, SOCKS5</b> proxies',
      '<b class="font-semibold text-text">0.6 ms</b> synchronizer delay',
      '<b class="font-semibold text-text">Encrypted</b> sync',
    ],
    shotTitle: 'PassKeel — Profiles',
    shotNote: 'Windows 10 and 11',
    callout1: ['One device', 'per profile, on every launch'],
    callout2: ['Encrypted', 'before upload, AES-GCM'],
    select: '<b class="font-semibold text-ink">Select a product</b> to explore features and downloads:',
    chips: { fingerprints: 'Fingerprints', proxies: 'Proxies', sync: 'Sync & teams', automation: 'Automation' },
  },
  products: {
    kicker: 'Two products, one engine',
    passkeelSub: 'Profile manager · {version}',
    passkeelText: 'Isolated browser profiles with consistent fingerprints, a proxy library, encrypted sync, teams and automation.',
    keelSub: 'Browser · {version}',
    keelText: 'Our Chromium 160-based browser on its own: Memory Saver on by default, Gemini, Lens, Shopping and Privacy Sandbox Topics switched off.',
    explore: 'Explore',
    stats: [['5', 'Free profiles'], ['160', 'Chromium version'], ['1,000', 'Profiles on Team'], ['5', 'Versions kept'], ['0.6 ms', 'Synchronizer delay'], ['AES-GCM', 'Sync encryption']],
  },
  why: {
    eyebrow: 'Why PassKeel',
    title: 'Three things that keep <span class="grad">accounts separate</span>',
    lead: 'PassKeel is built around three ideas: isolate every profile, make each one look like one ordinary device, and let you work from any of your computers.',
    cards: [
      ['Isolated by design', 'Each profile has its own storage, cookies, cache, extensions and proxy, encrypted with its own key. Opening one never touches another.'],
      ['Consistent by construction', 'Settings are generated as one coherent device and applied inside the browser engine before the first page loads.'],
      ['Yours on every computer', 'Profiles sync encrypted while you are signed in. Open one on your laptop and it closes, saved, on your desktop.'],
    ],
  },
  fingerprints: {
    eyebrow: 'Fingerprints',
    title: 'One believable <span class="grad">device per profile</span>',
    lead: 'When you create a profile, PassKeel generates a complete set of settings that belong together, then keeps them stable on every launch and every computer.',
    bullets: [
      'User agent and Client Hints always match the engine version the profile runs on',
      'Screen, GPU (WebGL and WebGPU), fonts, voices and media devices from real-device rules',
      'Time zone, languages and geolocation follow the proxy’s exit location',
      'Every value can be generated, taken from this computer, or set by hand',
    ],
    link: 'How fingerprints work',
    shotTitle: 'Profile editor · Fingerprint',
    shotNote: 'Generated',
    callout: ['Coherent', 'values that exist on real devices'],
  },
  workspace: {
    eyebrow: 'One workspace',
    title: 'Everything a profile needs, <span class="grad">in one app</span>',
    lead: 'Proxies, sync, teams and automation are built in, so a profile is ready to work the moment you open it.',
    cards: [
      { file: 'Proxies', eyebrow: 'Proxies', title: 'A checked proxy for every profile', text: 'HTTP, HTTPS and SOCKS5 with names, checks, exit location and a strict no-direct-fallback rule.' },
      { file: 'Sync', eyebrow: 'Sync', title: 'Encrypted sync and hand-over', text: 'Profiles follow you between computers, encrypted before upload, open in one place at a time.' },
      { file: 'Team', eyebrow: 'Teams', title: 'Roles, seats and per-profile rights', text: 'Invite people, choose what each can do, and see who opened what.' },
      { file: 'Automation', eyebrow: 'Automation', title: 'Record once, run on many profiles', text: 'A no-code recorder with CSV variables and schedules, plus a local API for your own scripts.' },
    ],
  },
  useCases: {
    title: 'See it working in <span class="grad">real workflows</span>',
    lead: 'PassKeel is for legitimate multi-account work. Fraud, account takeover, spam and ban evasion are forbidden by our <a class="link" href="{aup}">acceptable use policy</a>.',
    tablist: 'Use cases',
    featuresUsed: 'Features used',
    tryFree: 'Try it free',
    items: {
      ecommerce: {
        label: 'E-commerce', file: 'Profiles · E-commerce group',
        title: 'Separate storefronts and seller accounts',
        text: 'Keep each brand, region or marketplace account in its own profile, with its own proxy, cookies and logins, so sessions never mix.',
        used: ['Groups and tags', 'Proxy per profile', 'Templates', 'Share without passwords'],
      },
      social: {
        label: 'Social media', file: 'Window synchronizer',
        title: 'Many client accounts, side by side',
        text: 'Agencies keep every client account in its own isolated profile, open several at once, and repeat the same steps in all of them.',
        used: ['Window synchronizer', 'Per-profile permissions', 'Activity log', 'Hand-over'],
      },
      ads: {
        label: 'Ads & brand safety', file: 'Proxies',
        title: 'See pages the way other regions see them',
        text: 'Open the same page through profiles in different countries, each with a time zone, language and location that match its proxy.',
        used: ['Proxy checks', 'Location matching', 'Schedules', 'Screenshots per run'],
      },
      qa: {
        label: 'QA & testing', file: 'Automation · connections',
        title: 'Test across devices, locales and regions',
        text: 'Point your existing Puppeteer, Playwright or Selenium tests at PassKeel profiles through the local API.',
        used: ['Local API', 'CDP and WebDriver', 'Headless opens', 'Window grid'],
      },
    },
  },
  bento: {
    title: 'The complete <span class="grad">profile workspace</span>',
    lead: 'The details that save you time every day: bulk edits, templates, imports, PIN-locked profiles and a full activity log.',
    bulkTitle: 'Bulk actions',
    bulkText: 'Select many profiles and open, close, move, tag, assign proxies, share or export them at once.',
    bulkShot: 'Profiles · 6 selected',
    bulkLink: 'Organising profiles',
    templatesTitle: 'Templates',
    templatesText: 'Save a profile’s setup once and create many profiles from it.',
    templatesShot: 'Templates',
    importTitle: 'Import',
    importText: 'From CSV, Excel or another app’s export.',
    importShot: 'Import',
    activityTitle: 'Activity log',
    activityText: 'Every change, open and export.',
    activityShot: 'Activity',
  },
  sync: {
    eyebrow: 'Sync and hand-over',
    title: 'Pick up a profile <span class="grad">on any computer</span>',
    lead: 'Sign in on a second computer and your profiles are there. Open one that is running elsewhere and PassKeel saves it there, uploads it and opens it here.',
    bullets: [
      'Sync is on by default while you are signed in; keep any profile “Only on this computer”',
      'Encrypted on your computer before upload; the server stores ciphertext',
      'A profile is open on one computer at a time, so changes never collide',
      'Paid plans keep the last 5 versions of each profile to restore',
    ],
    link: 'About sync',
    shotTitle: 'PassKeel · Sync',
  },
  security: {
    eyebrow: 'Built to be trusted',
    title: 'Protect profiles <span class="grad">at every step</span>',
    lead: 'Encryption, locks and a record of what happened, on every plan.',
    cards: [
      ['Encrypted per profile', 'Each profile’s data is encrypted with its own key, before anything leaves your computer.'],
      ['PIN-locked profiles', 'Lock sensitive profiles behind your account PIN, asked every time they open; hide them until it’s entered.'],
      ['Activity log', 'See every change, open, export and import on this computer; teams get an audit log.'],
      ['Support bundle', 'One click builds a support bundle with API keys, tokens and passwords removed.'],
    ],
    engineTitle: 'Built on our own browser',
    engineText: 'Because we build Keel ourselves, a profile’s settings are applied inside the engine, not patched in afterwards. Proxy passwords reach it through a private pipe, it never opens a debugging port, and with a proxy set nothing falls back to a direct connection.',
    engineLink: 'Inside Keel Engine',
    stats: [['160', 'Chromium version'], ['0', 'Debugging ports'], ['1', 'Computer at a time per profile'], ['30 days', 'Trash before deletion']],
  },
  keel: {
    title: 'Like the engine?<br /><span class="grad">Use it every day.</span>',
    text: 'Keel is also a browser of its own for Windows. Idle tabs go to sleep by default, Gemini, Lens, Shopping and Privacy Sandbox Topics are switched off, and menus open on the right monitor.',
    link: 'About Keel Browser',
    stats: [
      ['−75%', 'Memory for background tabs', 'In our 12-minute background-tab test, as idle tabs went to sleep.'],
      ['12 / 12', 'Menus on the right monitor', 'In our three-monitor check, up from 2 of 12 before the fix.'],
    ],
    quietTitle: 'Quieter by default',
    quietText: 'Gemini, Lens, Shopping and Privacy Sandbox Topics removed or off.',
  },
  faq: {
    title: 'Common questions',
    lead: 'Direct answers on profiles, fingerprints, Keel, sync and pricing.',
    items: [
      { q: 'What is PassKeel?', a: 'A Windows app for running many browser profiles side by side. Each profile is isolated (its own cookies, storage, proxy and extensions) and presents one consistent device to websites. Profiles run in Keel, our own Chromium-based browser.' },
      { q: 'What is Keel Browser?', a: 'Our Chromium 160-based browser. PassKeel runs every profile in it, and you can also install it on its own as an everyday browser, with Memory Saver on and Gemini, Lens, Shopping and Topics off. <a class="link" href="{keel}">About Keel</a>.' },
      { q: 'Is PassKeel free?', a: 'Yes. The Free plan gives you 5 profiles with the anti-detect browser, proxies, extensions, the window synchronizer and Mails, and no daily launch limits. Paid plans add profiles, members, encrypted sync, the local API, the recorder and Outreach: 50 profiles for $7, teams of 10 from $49. <a class="link" href="{pricing}">Compare plans</a>.' },
      { q: 'Does PassKeel make me undetectable?', a: 'No product can promise that, and we don’t. PassKeel makes each profile one consistent, ordinary-looking device and keeps profiles separate. Whether a site allows several accounts is up to that site’s rules, which you must follow.' },
      { q: 'Which systems does it run on?', a: 'Windows 10 and 11, 64-bit, installed from the Microsoft Store (or with winget), which keeps PassKeel up to date. macOS and Linux are planned; there is no date yet.' },
      { q: 'Can I use my own proxies?', a: 'Yes. Add HTTP, HTTPS and SOCKS5 proxies one at a time or as a list, check them, name them and assign one per profile. PassKeel is not a proxy provider.' },
      { q: 'Who can read my synced profiles?', a: 'Profiles are encrypted on your computer before upload, and your password is never sent. So that a forgotten password can be reset by e-mail, the service keeps a sealed recovery copy of your account key, held apart from the database. Profiles set to “Only on this computer” never leave it. <a class="link" href="{security}">How your data is protected</a>.' },
    ],
    more: 'More in the <a href="{faq}" class="link">full FAQ</a>, or <a href="{contact}" class="link">ask us</a>.',
  },
};

export default home;
/** The shape every language's home strings must have. */
export type HomeStrings = typeof home;
