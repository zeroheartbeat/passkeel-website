// Automation & API product page strings, English (the original). Markup: src/views/Automation.astro.
// de.ts / fr.ts have the same shape (type AutomationStrings). Code stays code; only its two comments are words.

const automation = {
  meta: {
    title: 'Automation & API',
    description: 'Window synchronizer, a no-code recorder with schedules, a local HTTP API with Python and Node.js SDKs, and Puppeteer, Playwright and Selenium connections to PassKeel profiles.',
  },
  hero: {
    area: 'Automation & API',
    title: 'Drive many profiles,<br class="hidden sm:block" /> <span class="grad">by hand or by script</span>',
    lead: 'Repeat your actions across windows with the synchronizer, record and schedule tasks without code, or connect your own scripts through the local API.',
    checks: ['Window synchronizer', 'No-code recorder', 'Local HTTP API', 'Puppeteer, Playwright, Selenium'],
    tabs: [
      { label: 'Synchronizer', title: 'Window synchronizer', desc: 'A leader and followers; actions replayed in every window.', tag: 'Synchronizer' },
      { label: 'Recorder', title: 'Recorder', desc: 'Recorded steps, editable by name.', tag: 'Automation › Recorder' },
      { label: 'Schedules', title: 'Schedules', desc: 'Runs by interval or cron expression.', tag: 'Automation › Schedules' },
      { label: 'API', title: 'Local API', desc: 'API keys and connection details.', tag: 'Settings › API' },
    ],
    stats: ['<b class="text-ink">0.6 ms</b> median synchronizer delay', '<b class="text-ink">127.0.0.1</b>:50325', '<b class="text-ink">2</b> SDKs', '<b class="text-ink">0</b> debugging ports'],
    apiRef: 'Local API reference',
  },
  ways: {
    eyebrow: 'Three ways to automate',
    title: 'Pick the level <span class="grad">that fits the job</span>',
    synchronizer: ['Synchronizer', 'Do it once by hand, and every follower window does the same, through Keel’s native input broadcast.'],
    recorder: ['Recorder', 'Record steps once, edit them by name, and run them across many profiles with CSV variables and schedules.'],
    api: ['Local API', 'Python and Node.js SDKs, OpenAPI, and CDP or WebDriver connections for the tools you already use.'],
  },
  sync: {
    eyebrow: 'Window synchronizer',
    title: 'Do it once, <span class="grad">in many windows</span>',
    lead: 'Pick a leader and followers. Clicks, typing, scrolling, tabs and navigation in the leader are replayed in every follower, through Keel’s native input broadcast.',
    bullets: [
      'Measured added delay: 0.6 ms median and 3 ms at the 95th percentile with 5 followers',
      'A different text per window, typed into the focused field, for forms that need unique values',
      'Key delays, pause and resume; followers take the leader’s window size at start',
      'Arrange windows in a grid on a chosen monitor, cascade them or resize them all',
      'Included on every plan, Free too',
    ],
    shotTitle: 'Synchronizer',
    callout: ['0.6 ms', 'median delay, 5 followers'],
  },
  recorder: {
    eyebrow: 'No-code automation',
    title: 'Record it, edit it, <span class="grad">run it everywhere</span>',
    lead: 'Record clicks, typing, navigation and waits in one profile. Edit the steps by name. Then run the recording across many profiles.',
    bullets: [
      'Runs across profiles with a concurrency limit, delays, and variables from a CSV file (one row per profile)',
      'Closed profiles are opened for the run and closed afterwards',
      'Logs and screenshots for every profile in every run',
      'Schedules by interval or cron expression, while PassKeel is running',
      'Every plan, Free included, runs across many profiles and has schedules',
    ],
    shotTitle: 'Schedules',
  },
  api: {
    eyebrow: 'Local API and SDKs',
    title: 'An HTTP API <span class="grad">on your own computer</span>',
    lead: 'PassKeel’s background service exposes an API on 127.0.0.1 (port 50325 by default). It lists, creates, edits, opens and closes profiles, manages proxies and groups, and streams events over a WebSocket.',
    bullets: [
      'API keys per user, sent as <code>X-Api-Key</code>; rate-limited; requests from web pages are refused without a valid key',
      'Described with OpenAPI, served by the app at <code>/openapi.json</code>',
      'Python (3.9+, standard library only) and Node.js (18+, no runtime dependencies) SDKs covering every operation',
      'Headless opens present the same identity as a window',
    ],
    link: 'Read the API reference',
    codeComments: ['// reads PASSKEEL_API_KEY', '// closed and saved afterwards'],
  },
  tools: {
    title: 'Your usual tools <span class="grad">connect the usual way</span>',
    lead: 'Keel never opens a debugging port. Instead, opening a profile through the API returns connection details with an unguessable session token, served by PassKeel’s bridge.',
    items: [
      ['Puppeteer', '<code>puppeteer.connect({ browserWSEndpoint })</code> with the endpoint the API returns'],
      ['Playwright', '<code>chromium.connectOverCDP(endpoint)</code>, from Node.js or Python'],
      ['Selenium', 'A remote WebDriver URL for Selenium’s standard <code>Remote</code> driver; PassKeel runs the matching chromedriver for you'],
      ['Any CDP client', 'Chrome-compatible <code>/json/version</code>, <code>/json/list</code>, <code>/json/new</code> and WebSocket endpoints'],
    ],
    shotTitle: 'Settings · API',
    note: 'The bridge blocks commands that would change a profile’s launch settings or close the browser behind PassKeel’s back; everything else is standard Chrome DevTools Protocol. Attaching automation doesn’t change any value a website can see, and tabs under automation aren’t discarded to save memory.',
  },
};

export type AutomationStrings = typeof automation;
export default automation;
