// Fingerprints product page strings, English (the original). Markup: src/views/Fingerprints.astro.
// de.ts / fr.ts have the same shape (type FingerprintsStrings).

const fingerprints = {
  meta: {
    title: 'Fingerprints',
    description: 'PassKeel generates one consistent, ordinary device per profile and applies it inside the browser engine, stable on every launch and every computer.',
  },
  hero: {
    area: 'Fingerprints',
    title: 'Every profile is one <br class="hidden sm:block" /><span class="grad">consistent, ordinary device</span>',
    lead: 'Websites compare dozens of browser values with each other and with your IP address. PassKeel generates them as one coherent set and keeps them stable, so a profile looks the same today, tomorrow and on your other computer.',
    checks: ['Applied inside the engine', 'Stable seed per profile', 'Matched to the proxy', 'Same on every computer'],
    tabs: [
      { label: 'Fingerprint', title: 'Generated settings', desc: 'The device a profile presents, generated from real-device rules.', tag: 'Profile editor › Fingerprint' },
      { label: 'General', title: 'Profile basics', desc: 'Name, group, tags, notes and start pages.', tag: 'Profile editor › General' },
      { label: 'Proxy & location', title: 'Proxy and location', desc: 'Time zone, languages and location follow the proxy.', tag: 'Profile editor › Proxy' },
      { label: 'Advanced', title: 'Settings as JSON', desc: 'The full settings document, checked as you type.', tag: 'Profile editor › Advanced' },
    ],
    stats: ['<b class="text-ink">10</b> surfaces controlled', '<b class="text-ink">1</b> seed per profile', '<b class="text-ink">50 km</b> location warning', '<b class="text-ink">Chrome</b> or <b class="text-ink">Edge</b> identity'],
    start: 'Getting started',
  },
  rules: {
    eyebrow: 'Why it holds up',
    title: 'Three rules every profile <span class="grad">follows</span>',
    lead: 'Contradictions give profiles away. PassKeel avoids them by construction, and tells you about the ones it can’t hide.',
    cards: [
      ['Generated, not random', 'Values come from versioned real-device rules: fonts that ship with the system, GPU strings that exist for it, common screen sizes.'],
      ['Matched to the proxy', 'Time zone, languages and geolocation come from the proxy’s exit location, with a warning before you save a mismatch.'],
      ['Same on every computer', 'A profile keeps its identity, including its GPU, when it syncs to another computer or a teammate opens it.'],
    ],
  },
  generated: {
    eyebrow: 'Generated, not random',
    title: 'Combinations that exist <span class="grad">on real devices</span>',
    lead: 'On creation, PassKeel generates a complete settings set from versioned real-device rules, then keeps it stable with a seed of its own.',
    bullets: [
      'A seed per profile keeps every derived value stable across launches',
      'The browser version in the user agent and Client Hints always equals the engine version, because the engine’s network fingerprints are genuine only for that version',
      'Each value can be <b>generated</b>, taken from <b>this computer</b>, or set <b>by hand</b>',
      'Contradictory manual values are flagged before you save, and refused by the engine',
    ],
    shotTitle: 'Fingerprint',
    callout: ['Seeded', 'stable on every launch'],
  },
  coverage: {
    eyebrow: 'Coverage',
    title: 'What a profile <span class="grad">controls</span>',
    lead: 'Applied inside the Keel engine before the first page loads, in every frame, popup and worker.',
    surfaces: [
      ['User agent and Client Hints', 'Always equal to the browser version the profile runs on; Google Chrome or Microsoft Edge identity'],
      ['Platform and device', 'Windows or macOS device identity; navigator values that agree with the user agent'],
      ['Screen', 'Size, available area and Windows scale factor, fitting the real monitor so maximised windows fill it'],
      ['Hardware', 'CPU cores and device memory in the values real devices report'],
      ['GPU', 'WebGL and WebGPU vendor and renderer, from a curated list of real devices'],
      ['Canvas and WebGL read-backs', 'Noise or real, set together, derived from the profile’s seed'],
      ['Fonts', 'Windows font lists that ship with the claimed system and are installed here'],
      ['Voices and media devices', 'Speech voices, cameras and microphones lists per profile'],
      ['Time zone, languages, geolocation', 'Derived from the proxy’s exit location, or set by hand'],
      ['WebRTC and DNS', 'No unproxied UDP when a proxy is set; optional DNS-over-HTTPS per profile through the proxy'],
    ],
  },
  location: {
    eyebrow: 'Matched to the proxy',
    title: 'Location values that <span class="grad">agree with your IP</span>',
    lead: 'Time zone, languages and geolocation follow the proxy’s exit location by default. If you change one so it no longer fits, PassKeel tells you before you save.',
    bullets: [
      'Warns when geolocation is more than 50 km from the proxy’s exit (threshold configurable)',
      'Warns when the time zone doesn’t fit the proxy’s country or region, or no language is common there',
      'Optionally matches the exit IP seen from inside the running profile, for VPN or proxy extensions',
      'You can keep a mismatch on purpose, for testing; the choice is recorded on the profile',
    ],
    link: 'About proxies',
    shotTitle: 'Profile editor · Proxy',
  },
  anyHardware: {
    eyebrow: 'Any computer',
    title: 'A profile keeps its identity <span class="grad">on every computer</span>',
    lead: 'Sync a profile to another of your computers, or hand it to a teammate, and it presents the same values there, including its own GPU identity, even when that computer has a different graphics card.',
    bullets: [
      'New profiles claim this computer’s GPU vendor; a profile made elsewhere keeps the one it was made with',
      'When a profile opens on a different GPU, PassKeel says so: drawings (canvas, WebGL, WebGPU read-backs) come from this computer’s GPU and differ from before',
      'On computers with two GPUs, the browser is pinned to one so every launch renders the same way',
      'Profiles are tied to one operating system family unless you opt in to open a macOS profile on Windows',
    ],
    link: 'Inside Keel Engine',
    shotTitle: 'Profile editor · Advanced',
  },
  honest: {
    quote: '“No browser can promise that sites will never detect or block a profile, and PassKeel doesn’t.”',
    text: 'What it does is avoid the contradictions that give profiles away, and tell you about the ones it can’t hide. The Keel team keeps a list of the known differences from Google Chrome, and how a site could notice them, with every engine release.',
  },
};

export type FingerprintsStrings = typeof fingerprints;
export default fingerprints;
