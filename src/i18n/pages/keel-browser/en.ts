// Keel Browser product page strings, English (the original). Markup: src/views/KeelBrowser.astro.
// de.ts / fr.ts have the same shape (type KeelBrowserStrings). {version} and {winget} are filled in by the view.

const keelBrowser = {
  meta: {
    title: 'Keel Browser',
    description: 'Keel is our Chromium 160-based browser for Windows: Memory Saver on by default, Gemini, Lens, Shopping and Topics off, and the engine inside PassKeel. Free in the Microsoft Store, version {version}.',
  },
  hero: {
    area: 'Browser',
    crumb: 'Keel Browser',
    title: 'A quieter Chromium,<br class="hidden sm:block" /> <span class="grad">built for many tabs</span>',
    lead: 'Keel is our own browser, built from Chromium 160. Idle tabs go to sleep by default, Gemini, Lens, Shopping and Privacy Sandbox Topics are switched off, and it is the engine every PassKeel profile runs in.',
    checks: ['Chromium 160', 'Windows 10 and 11, 64-bit', 'Free', 'Microsoft Store'],
    tabs: [
      { label: 'New tab', title: 'New tab page', desc: 'A fresh profile, with the Customize Keel button.' },
      { label: 'Browsing', title: 'Everyday browsing', desc: 'Tabs, the toolbar and a normal web page.' },
      { label: 'Memory Saver', title: 'Memory Saver settings', desc: 'On by default; choose how eagerly tabs sleep.', tag: 'Settings › Performance' },
      { label: 'About', title: 'About Keel', desc: 'The version you are running.', tag: 'Settings › About' },
    ],
    stats: ['<b class="text-ink">Chromium</b> 160.0.8180.0', '<b class="text-ink">Microsoft</b> Store', '<b class="text-ink">Automatic</b> updates', '<b class="text-ink">No</b> services'],
    requirements: 'System requirements',
  },
  why: {
    eyebrow: 'Why Keel',
    title: 'Three things <span class="grad">Keel does differently</span>',
    lead: 'It is Chromium underneath, so sites work as they do in Chrome. What changes is what runs by default.',
    sleep: ['Tabs that sleep', 'Memory Saver is on from the first start. Idle tabs are discarded and come back when you click them, dimmed in the tab strip so you can tell.'],
    quiet: ['Quieter by default', 'Gemini, Google’s on-device AI model service, shopping, Lens and Privacy Sandbox Topics are removed or switched off. No usage statistics or crash reports by default.'],
    fixes: ['Fixes that matter', 'Menus, bubbles and pop-ups open on the right monitor in extended mode, a Chromium bug we found and fixed for our own users.'],
  },
  memory: {
    eyebrow: 'Memory Saver',
    title: 'Idle tabs <span class="grad">go to sleep</span>',
    lead: 'Keel ships with Memory Saver turned on. Tabs you haven’t used for a while are discarded, freeing their memory, and reload when you come back to them.',
    bullets: [
      'Sleeping tabs are easy to spot: a dimmed title and a grey, faded icon',
      'Feed sites (YouTube, Reddit, X, Facebook, Instagram, LinkedIn, TikTok) wait five times longer before they sleep',
      'When a sleeping tab comes back, Keel restores where you had scrolled to on most sites',
      'Change how eagerly tabs sleep, or turn it off, in Settings › Performance',
    ],
    shotTitle: 'Keel · sleeping tabs',
    shotNote: 'Memory Saver',
    callout: ['−75% memory', 'background tabs, 12-minute test*'],
    footnote: '*Our background-tab test: private memory fell from about 2.6 GB to about 590 MB over 12 minutes as tabs were discarded, with the discard time shortened to 5 minutes for the test. With 10 sites open and nothing discarded, Keel used slightly less memory than Chrome and Edge (2.27 GB, 2.33 GB, 2.64 GB); at idle with one tab, Edge used less.',
  },
  privacy: {
    eyebrow: 'Quieter by default',
    title: 'Less running <span class="grad">in the background</span>',
    lead: 'Keel keeps Chromium’s web platform and leaves out or switches off the Google features most people never asked for.',
    bullets: [
      'Removed from the build: Gemini resources, the on-device AI model service, VR and AR, Chrome Remote Desktop host, Cast and Live Caption',
      'Switched off: Gemini in Chrome, Privacy Sandbox Topics and attribution reporting, Optimization Guide hints and model downloads, Shopping and Lens',
      'Google sign-in off by default; no usage statistics or crash reports unless you turn them on',
      'H.264, AAC and MP3 playback included; Widevine downloads by itself after the first start',
    ],
    shotTitle: 'Keel · menu',
  },
  monitors: {
    eyebrow: 'Multi-monitor',
    title: 'Menus open on <span class="grad">the right screen</span>',
    lead: 'With monitors in extended mode, Chromium could open menus, bubbles and pop-ups on the wrong monitor when the display scale was forced. Keel fixes it at the source.',
    bullets: [
      'In our three-monitor check, 12 of 12 menu placements landed correctly, up from 2 of 12',
      'Fixed in the display code, so it covers menus, bubbles, pop-ups and window positions alike',
      'The app menu’s profile row shows the profile’s own name',
    ],
    link: 'Keel release notes',
    shotTitle: 'Keel',
  },
  engine: {
    eyebrow: 'Inside PassKeel',
    title: 'Keel Engine: <span class="grad">the build PassKeel runs</span>',
    lead: 'Every PassKeel profile runs in Keel Engine, a build of the same code with a managed mode made for profile managers. It presents as plain Chromium, so a profile can claim Chrome or Edge consistently.',
    cards: [
      ['Settings applied natively', 'A profile’s settings reach the browser, network, GPU and page processes before the first navigation, in every frame, popup and worker. No extension, injected script or DevTools overrides.'],
      ['Secrets only through a pipe', 'Proxy passwords and the profile’s storage key reach the engine over a private pipe, never in a file or on the command line.'],
      ['No debugging port', 'In managed mode the engine refuses remote-debugging ports. Your tools connect through PassKeel’s token-protected bridge.'],
      ['Strict proxy routing', 'With a proxy set, nothing falls back to a direct connection, host names resolve through the proxy, and UDP that can’t be proxied is blocked.'],
      ['Consistency checks', 'Settings that contradict each other are refused with a clear error, instead of producing a half-real identity.'],
      ['Native input broadcast', 'The window synchronizer uses the engine’s own input capture and replay, faster and more reliable than scripted input.'],
    ],
    anyTitle: 'A profile keeps its device on any computer',
    anyText: 'Since engine r4, a profile keeps the GPU it claims when it opens on a computer with different graphics hardware, and PassKeel can open a macOS profile on Windows when you opt in. Drawing still comes from this computer’s GPU, and fonts, emoji and form controls stay the host’s.',
    stats: [['r4', 'own GPU everywhere'], ['r3', 'cross-OS opt-in'], ['160', 'Chromium version'], ['0', 'debugging ports']],
    link: 'How PassKeel uses the engine for fingerprints',
  },
  req: {
    eyebrow: 'System requirements',
    title: 'Runs on <span class="grad">Windows 10 and 11</span>',
    items: ['Windows 10 (version 2004 or later) or Windows 11, 64-bit (x64)', 'Installs from the Microsoft Store for your Windows account; no administrator rights', 'Doesn’t make itself the default browser, and adds no services or scheduled tasks', 'The Microsoft Store keeps it up to date', 'Uninstall it in Settings › Apps'],
    goodTitle: 'Good to know',
    good: [
      'Want Keel as your default browser? Choose it in Windows Settings › Apps › Default apps.',
      'Features that need Google’s API keys (sign-in, Translate, server speech recognition, network location) don’t work.',
      'Updates arrive automatically through the Microsoft Store.',
    ],
  },
  get: {
    title: 'Get <span class="grad-cyan">Keel {version}</span>',
    sub: 'Version {version} · Windows 10 and 11, 64-bit · free in the Microsoft Store',
    releaseNotes: 'Release notes',
  },
  faq: {
    title: 'Common questions',
    lead: 'Keel, Keel Engine and PassKeel, plainly.',
    items: [
      { q: 'Is Keel the same browser PassKeel uses?', a: 'Same code, two builds. <b>Keel</b> is the branded browser you can install on its own. <b>Keel Engine</b> is the build PassKeel launches for profiles; it presents as plain Chromium and adds the managed mode PassKeel needs. PassKeel installs its own engine, so you don’t need Keel to use PassKeel.' },
      { q: 'Which Chromium version is it?', a: 'Chromium 160.0.8180.0. The current browser build is {version}.' },
      { q: 'Where do I get Keel?', a: 'From the Microsoft Store: use the Download from the Microsoft Store badge on this page, or search the Store app for Keel Browser. From a terminal: <code>{winget}</code>. The Store keeps Keel up to date.' },
      { q: 'Does it sync with a Google account?', a: 'No. Google sign-in is off by default, and Google services that need Google’s API keys (sign-in, Translate, server speech recognition, network location) don’t work in Keel.' },
      { q: 'Can I watch protected video?', a: 'Widevine is enabled and downloads by itself a few minutes after the first start. Hardware-level protection (used by some services for their highest resolutions) isn’t available.' },
      { q: 'What about macOS and Linux?', a: 'Windows 10 and 11 (64-bit) only for now. macOS and Linux are planned.' },
    ],
  },
  cta: {
    title: 'Try <span class="grad">Keel</span> on Windows',
    lead: 'Free in the Microsoft Store. Install it next to your current browser; it won’t change your defaults.',
  },
};

export type KeelBrowserStrings = typeof keelBrowser;
export default keelBrowser;
