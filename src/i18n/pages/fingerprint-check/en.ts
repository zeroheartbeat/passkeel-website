// Fingerprint & leak check page strings, English (the original). Markup: src/views/FingerprintCheck.astro.
// de.ts / fr.ts have the same shape (type FingerprintCheckStrings). The check titles and the live results are in
// client-<locale>.ts (they run in the browser). {download} is a link filled in by the view.

const fingerprintCheck = {
  meta: {
    title: 'Browser fingerprint & leak test — free',
    description: 'Free browser fingerprint and leak test: IP, time zone and language against your location, WebRTC leaks, canvas, WebGL, audio, fonts, WebGPU, automation signs and user agent consistency, plus a fingerprint ID. Runs in your browser; nothing is stored.',
  },
  hero: {
    eyebrow: 'Free tool',
    title: 'Browser fingerprint <span class="grad">&amp; leak test</span>',
    lead: 'See what websites see: your IP and its location, time zone and language mismatches, WebRTC leaks, canvas, WebGL, audio and fonts, automation signs and user agent consistency. Every check runs in your browser.',
  },
  /** Shown with ?welcome=1: PassKeel opens this page in every new browser profile's first window. */
  welcome: {
    h1: 'Browser fingerprint & leak test',
    title: 'Your new browser profile is ready',
    text: 'This page shows what websites see from this profile. Before you sign in anywhere:',
    steps: [
      'Give the profile a proxy in PassKeel if it should browse from another place.',
      'Check below that location, time zone and language match that place.',
      'Then open your sites. This test stays at passkeel.com/fingerprint-check.',
    ],
    dismiss: 'Dismiss',
  },
  privacyShort: 'Every check runs in your browser. The only request to our server is the IP lookup, and nothing is stored.',
  privacyMore: 'More about privacy',
  jumpTo: 'Sections',
  card: {
    title: 'Fingerprint &amp; leak check',
    running: 'Running…',
    pill: 'Checking your browser…',
    wait: 'This takes a few seconds (WebRTC waits for the STUN server).',
    badge: 'Checking',
  },
  copy: 'Copy results',
  rerun: 'Run again',
  copied: 'Copied',
  privacy: '<b>Your privacy:</b> every browser check runs locally, in your browser. Nothing this page learns about your fingerprint is sent to us or stored, and this page loads no analytics. The only request to our server is the IP lookup: it sees your IP address (as every website you visit does), and the address is not stored or logged. The WebRTC check also asks a public STUN server (Google’s) for your address, the same request video-call sites make.',
  cta: {
    title: 'Running several accounts?',
    text: 'PassKeel gives every profile its own proxy-matched time zone and languages, keeps WebRTC to the proxy, gives each profile its own canvas and GPU identity, and keeps navigator.webdriver off even with automation attached. Free for 5 profiles.',
    button: 'Get PassKeel free',
  },
  explain: {
    eyebrow: 'What the checks mean',
    title: 'Each check, and <span class="grad">how to fix it</span>',
    lead: 'Pass means it looks like an ordinary browser. Info is worth knowing but not a problem. Warning is unusual and some sites may notice. Problem is a clear leak or an inconsistency real devices don’t have. The score starts at 100 and loses points for each warning and problem.',
    fixLabel: 'How to fix it:',
    /** By check id, in the order of the page: what it measures and how to fix it. Titles come from client-<locale>.ts. */
    items: {
      ip: {
        what: 'The address every website sees, where it is, and which network it belongs to. The “hosting network” label is a hint from a list of cloud, hosting and CDN networks: sites treat traffic from those as likely VPN or proxy traffic.',
        fix: 'For accounts that should look like a home user, use a residential or mobile proxy rather than a datacenter one, and keep one proxy per account.',
      },
      timezone: {
        what: 'Your browser reports its time zone to every page through JavaScript. If your IP is in Germany but your clock runs on New York time, that’s one of the easiest proxy and VPN tells to spot.',
        fix: 'Set the browser profile’s time zone to the proxy’s location. Change both together, and change the time zone completely: a time-zone name that disagrees with the clock offset is a tell of its own.',
      },
      language: {
        what: 'navigator.languages and the Accept-Language header list your preferred languages. People browse in English everywhere, so English alone isn’t a warning; a language nobody in the IP’s country uses is a weak signal.',
        fix: 'Give each profile languages that fit its proxy country, usually the local language followed by English.',
      },
      webrtc: {
        what: 'WebRTC (used for video calls) can find your public address by asking a STUN server directly, outside the proxy. If it finds a different public address than the one websites see, your real IP has leaked.',
        fix: 'Limit WebRTC to the proxy (Chromium’s “disable non-proxied UDP” policy) or turn it off in the profile. Seeing only hidden local names or no addresses at all is the safe result.',
      },
      canvas: {
        what: 'A page draws text and shapes on a hidden canvas and hashes the pixels. Graphics drivers, fonts and settings make the result differ from device to device. A unique hash is normal and not a problem on its own.',
        fix: 'It matters when several accounts that should look unrelated share one hash. Give each profile its own, stable canvas identity. Noise that changes on every read is detectable, so stability matters too.',
      },
      webgl: {
        what: 'WebGL reveals your GPU’s vendor and model (the “unmasked renderer”) along with its limits and drawing output. An Apple GPU on a Windows user agent, or a Direct3D renderer on a Mac, can’t happen on a real device.',
        fix: 'Keep the GPU claim consistent with the operating system the browser says it runs on, and keep it the same for a profile every time it opens.',
      },
      automation: {
        what: 'navigator.webdriver is true when a browser is controlled by Selenium, Puppeteer or Playwright with default settings. Driver variables (such as chromedriver’s cdc_ keys) and a “HeadlessChrome” user agent give automation away too.',
        fix: 'Use a browser that hides navigator.webdriver and doesn’t inject driver variables, and don’t run headless with a headless user agent. Note: this check also flags our own test tools, which run a headless browser.',
      },
      useragent: {
        what: 'Chromium browsers describe themselves three ways: the User-Agent string, navigator.platform, and User-Agent Client Hints (navigator.userAgentData). A user agent switcher usually changes only the first one.',
        fix: 'Change the whole identity together, so the operating system, version and mobile flag agree everywhere.',
      },
      hardware: {
        what: 'Screen size, pixel ratio, colour depth, CPU threads and device memory. Browsers report memory only as 0.25 to 32 GB in powers of two, so a value like 6 GB can’t come from a real browser.',
        fix: 'Use real-world combinations: a common screen size for the claimed device, a matching pixel ratio, and plausible CPU and memory values.',
      },
      media: {
        what: 'Any page can count your cameras, microphones and speakers. Their names stay hidden until you allow access. This page shows counts only.',
        fix: 'Nothing to fix in most cases. Avoid giving camera or microphone permission to sites that don’t need it, so they can’t read device names.',
      },
      webglx: {
        what: 'Besides the GPU name, WebGL exposes dozens of limits (texture sizes, shader precision) and a list of extensions. Together they narrow down the GPU and driver.',
        fix: 'Nothing to fix by itself. What matters is that these values fit the GPU the browser claims and stay the same for one profile.',
      },
      audio: {
        what: 'A page renders a short sound without playing it and hashes the result. Small differences in audio processing make it differ between devices.',
        fix: 'Keep it stable for a profile. Noise that changes on every reading is easier to detect than a stable value.',
      },
      fonts: {
        what: 'Pages can test which fonts are installed by measuring text. A font list that doesn’t fit the system (no Segoe UI on Windows, say) stands out.',
        fix: 'Keep the font list consistent with the operating system the browser claims; avoid installing unusual fonts in a browser you use for separate accounts.',
      },
      webgpu: {
        what: 'WebGPU is the newer graphics API. It also names the GPU maker and architecture, so sites can compare it with WebGL.',
        fix: 'If WebGPU and WebGL name different GPU makers, change both together or turn WebGPU off in that profile.',
      },
      voices: {
        what: 'The list of text-to-speech voices depends on the operating system and its installed languages. This page counts them.',
        fix: 'Usually nothing. A Windows or macOS browser with no voices at all is unusual.',
      },
      plugins: {
        what: 'Modern Chromium browsers list five fixed PDF entries in navigator.plugins when the built-in PDF viewer is on. Old headless browsers listed none.',
        fix: 'Keep the plugin list and the PDF viewer setting consistent with a normal browser.',
      },
      headless: {
        what: 'Headless browsers show other traits: notification permissions that contradict each other, a window without size, an empty language list, or a DevTools protocol client reading the console.',
        fix: 'Run automation in a full, visible browser profile. A console reader is expected when you have DevTools open yourself.',
      },
      display: {
        what: 'Through CSS, pages can read your colour gamut, HDR support and preferences such as dark mode and reduced motion.',
        fix: 'Nothing to fix. These are normal settings.',
      },
      input: {
        what: 'Touch points and pointer type tell a phone from a desktop. A phone that reports no touchscreen is a clear inconsistency.',
        fix: 'If you change the device type, change touch support with it.',
      },
      battery: {
        what: 'Chromium browsers offer the Battery API; Firefox and Safari don’t. Its presence should fit the browser the user agent names.',
        fix: 'Nothing to fix in most cases.',
      },
      dnt: {
        what: 'Do Not Track and Global Privacy Control ask sites not to track you or sell your data. Most browsers send neither.',
        fix: 'Your choice. Turning them on is reasonable, but they make your browser slightly rarer.',
      },
      cookies: {
        what: 'Whether the browser allows cookies. This page reads the setting and sets no cookies itself.',
        fix: 'Allow cookies in a profile you use for accounts; many sites won’t sign you in without them.',
      },
      storage: {
        what: 'The amount of storage the browser offers sites. Private and guest windows offer much less, and sites use that to spot them.',
        fix: 'Use a normal (not private) window for accounts you want to keep.',
      },
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions about the test',
    items: [
      { q: 'Is this test free? Do I need an account?', a: 'Yes, it’s free and there is nothing to sign up for. Open the page and the checks run by themselves.' },
      { q: 'What data does this page send or store?', a: 'Every browser check runs locally, in your browser, and nothing it measures is sent to us or stored. This page loads no analytics. The only request to our server is the IP lookup: it sees your IP address, as every website you visit does, and the address is not stored or logged. The WebRTC check also asks a public STUN server (Google’s) for your address, the same request video-call sites make.' },
      { q: 'My canvas hash is unique. Am I being tracked?', a: 'Not because of that alone. Almost every device produces a slightly different canvas image, so a unique hash is normal. It becomes a problem when several accounts that should look unrelated share the same hash, which is how sites link them.' },
      { q: 'Why does a datacenter IP get a warning and not a problem?', a: 'Plenty of honest people use VPNs and cloud services. But many sites score hosting networks as riskier, so for accounts that should look like a home user it’s worth knowing. The label is a hint from a list of hosting networks, not proof either way.' },
      { q: 'The test says WebRTC shows no addresses at all. Is that bad?', a: 'No. It means WebRTC can’t make direct connections around your connection, so it can’t leak your address. That’s what a browser looks like when WebRTC is limited to the proxy.' },
      { q: 'Why is navigator.webdriver a problem?', a: 'Browsers set it to true when automation software controls them, and sites read it first. Normal browsers report false. If you automate a browser on purpose, use one that keeps it false.' },
      { q: 'How do I fix a time zone or language mismatch?', a: 'Match them to the proxy: the time zone of the proxy’s location and the languages people there use. Anti-detect browsers such as PassKeel set both from the proxy’s exit location for each profile.' },
      { q: 'What is the fingerprint ID?', a: 'A short hash of the surfaces this page measures: canvas, WebGL, audio, fonts, screen, user agent, time zone, languages and more, but not your IP. Open the page twice in one browser profile and it should stay the same; two profiles should show different IDs. Nothing is stored, so write it down or copy it to compare.' },
      { q: 'Why did this page open in my new PassKeel profile?', a: 'PassKeel opens it once in every new browser profile, so you can see what websites see before you sign in anywhere. Close it whenever you like; the profile is ready either way.' },
      { q: 'Does passing every check mean I can’t be detected?', a: 'No test can promise that. Sites also look at behaviour, cookies, account history and many signals a single page can’t see. This test catches the common, easy-to-spot leaks and inconsistencies.' },
    ],
    credits: 'IP location: <a class="link" href="https://db-ip.com">IP Geolocation by DB-IP</a>, licensed under <a class="link" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The hosting-network label is our hint from a list of hosting, cloud and CDN networks.',
  },
};

export type FingerprintCheckStrings = typeof fingerprintCheck;
export default fingerprintCheck;
