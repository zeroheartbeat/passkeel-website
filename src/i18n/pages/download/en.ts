// Download page strings, English (the original). Markup: src/views/Download.astro. de.ts / fr.ts have the same
// shape (type DownloadStrings). {version}, {app} and {keel} are filled in by the view; links inside text use
// {href} placeholders the view passes through lp().

const download = {
  meta: {
    title: 'Download',
    description: 'Get PassKeel for Windows 10 and 11 (64-bit) from the Microsoft Store or with winget, and Keel Browser {keel} the same way.',
  },
  hero: {
    eyebrow: 'Downloads',
    title: 'Download <span class="grad">PassKeel and Keel</span>',
    lead: 'Two Windows products from Vanguard Systems Group LLC: PassKeel, the workspace for browser profiles, mail and outreach, and Keel, the Chromium-based browser it runs on. Both are free, and both come from the Microsoft Store, which installs them and keeps them up to date.',
    crumb: 'Download',
  },
  passkeel: {
    chip: 'Profiles, mail, outreach',
    blurb: 'Separate browser profiles, the mail of all your businesses and cold email outreach, in one app with end-to-end encrypted sync. One install from the Microsoft Store gives you the app, Mails, Outreach, its background service and the Keel engine.',
    facts: ['Free for 5 browser profiles and 2 mail accounts, with proxies, extensions and Mails; account created in the app', 'From the Microsoft Store: signed by Microsoft, updates arrive automatically', 'Includes its own copy of the Keel engine'],
  },
  keel: {
    chip: 'Browser',
    blurb: 'Our Chromium 160-based browser on its own: Memory Saver on by default, Gemini, Lens, Shopping and Topics off.',
    facts: ['Free, no account needed', 'From the Microsoft Store: signed by Microsoft, updates arrive automatically', 'No default-browser change, services or scheduled tasks'],
  },
  card: {
    title: '{app} for Windows',
    version: 'Version {version} in the Microsoft Store · Windows 10 and 11, 64-bit',
    releaseNotes: 'Release notes',
    inStore: 'In the Store:',
  },
  notSure: 'Not sure which you need? PassKeel already includes Keel; install the Keel browser only if you want it as an everyday browser.',
  install: {
    eyebrow: 'Install',
    title: 'From download to <span class="grad">first profile</span>',
    steps: [
      ['Get it from the Microsoft Store', 'Choose Download from the Microsoft Store above, then Get (or Install) in the Store; or run the winget command. It installs for your Windows user, and the Store keeps it up to date.'],
      ['Create a free account', 'Sign up inside the app and accept the usage policy. Bought a plan already? Use the e-mail you paid with; the plan is applied once you confirm it.'],
      ['Create your first profile', 'Add a proxy, create a profile and open it. The getting started guide walks you through it.'],
    ],
    moving: 'Installed PassKeel or Keel with an earlier setup program? See moving to the Microsoft Store version for <a href="{pkMove}" class="link">PassKeel</a> or <a href="{keelMove}" class="link">Keel Browser</a>.',
    guide: 'Getting started guide',
    shotTitle: 'PassKeel · New browser profile',
  },
  req: {
    eyebrow: 'System requirements',
    title: 'What you need',
    caption: 'System requirements for PassKeel and Keel Browser',
    requirement: 'Requirement',
    rows: [
      ['Operating system', 'Windows 10 (version 2004 or later) or Windows 11, 64-bit (x64)', 'Windows 10 (version 2004 or later) or Windows 11, 64-bit (x64)'],
      ['Install from', 'Microsoft Store, or winget', 'Microsoft Store, or winget'],
      ['Memory', 'Plan for about 600 MB per open profile; 16 GB lets you keep many open', 'As for Chrome; Memory Saver puts idle tabs to sleep'],
      ['Disk', 'About 1 GB for the app and engine, plus your profiles', 'Download size as shown in the Microsoft Store; more once installed'],
      ['Network', 'Internet for sign-in, licence checks and sync', 'Internet for browsing'],
      ['Graphics', 'A graphics driver is recommended; virtual machines and remote desktops work with software rendering', 'A graphics driver is recommended'],
      ['Account', 'Free PassKeel account, created in the app', 'None'],
    ],
    planned: 'macOS and Linux are planned, with no date yet. <a href="{contact}" class="link">Tell us</a> if you need them.',
  },
};

export type DownloadStrings = typeof download;
export default download;
