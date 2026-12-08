// Proxies product page strings, English (the original). Markup: src/views/Proxies.astro.
// de.ts / fr.ts have the same shape (type ProxiesStrings).

const proxies = {
  meta: {
    title: 'Proxies',
    description: 'A proxy library for HTTP, HTTPS and SOCKS5 proxies: bulk import, names, checks with exit IP and location, one proxy per profile, and no direct fallback when a proxy fails.',
  },
  hero: {
    area: 'Proxies',
    title: 'Bring your proxies.<br class="hidden sm:block" /> <span class="grad">PassKeel keeps them honest.</span>',
    lead: 'Add proxies from any provider, check them, name them and give each profile its own. PassKeel is not a proxy provider; it makes sure every profile really goes through the proxy you chose.',
    checks: ['HTTP, HTTPS and SOCKS5', 'Paste whole lists', 'Exit IP and location', 'No direct fallback'],
    tabs: [
      { label: 'Proxy list', title: 'All your proxies', desc: 'Names, location, status, and how many profiles use each.', tag: 'Proxies' },
      { label: 'Add a proxy', title: 'Add or paste proxies', desc: 'One at a time or a whole list, in the formats providers use.', tag: 'Proxies › Add' },
      { label: 'Per profile', title: 'A proxy for each profile', desc: 'Location values follow the proxy you assign.', tag: 'Profile editor › Proxy' },
      { label: 'Dark theme', title: 'Proxies, dark theme', desc: 'The same screen with the app’s dark theme.', tag: 'Settings › Appearance' },
    ],
    stats: ['<b class="text-ink">3</b> proxy types', '<b class="text-ink">4</b> list formats', '<b class="text-ink">1</b> proxy per profile', '<b class="text-ink">0</b> direct fallbacks'],
    first: 'Add your first proxy',
  },
  why: {
    eyebrow: 'Why it matters',
    title: 'A proxy you can <span class="grad">actually trust</span>',
    lead: 'A profile is only as separate as its connection. PassKeel checks the proxy, matches the profile to it, and never quietly goes around it.',
    library: ['One library', 'Every proxy in one list, named, tagged and searchable, with passwords stored encrypted.'],
    check: ['Checked before use', 'Reachability, exit IP, country, city, operator and latency, before a profile opens.'],
    kill: ['No direct fallback', 'A failing proxy blocks traffic; it never leaks it through your own connection.'],
  },
  library: {
    eyebrow: 'Proxy library',
    title: 'One list for <span class="grad">all your proxies</span>',
    lead: 'HTTP, HTTPS and SOCKS5, with user name and password when needed. Paste one, or a whole list in the formats providers hand out.',
    bullets: [
      'Formats: <code class="font-mono text-[14px]">host:port</code>, <code class="font-mono text-[14px]">host:port:user:pass</code>, <code class="font-mono text-[14px]">user:pass@host:port</code>, with an optional type prefix such as <code class="font-mono text-[14px]">socks5://</code>',
      'Names, tags and search; edit a proxy at any time',
      'See how many profiles share each proxy, with a warning when several do',
      'Passwords are stored encrypted and shown only with permission',
    ],
    shotTitle: 'Add proxies',
  },
  check: {
    eyebrow: 'Proxy checks',
    title: 'Checks <span class="grad">before every open</span>',
    lead: 'A proxy check shows whether it is reachable, its exit IP, country and city, network operator and latency. It runs when you ask, and before a profile opens.',
    items: [
      ['Reachable', 'Up or down, with a plain-language reason'],
      ['Exit IP', 'The address websites will see'],
      ['Location', 'Country, city and network operator from an offline database that downloads itself'],
      ['Latency', 'How long the proxy takes to answer'],
    ],
    shotTitle: 'Edit proxy',
  },
  location: {
    eyebrow: 'Location matching',
    title: 'Time zone, language and location <span class="grad">follow the proxy</span>',
    lead: 'When a profile uses a proxy, its time zone, languages and geolocation come from the proxy’s exit location by default. Change the proxy and they follow. Override any of them and PassKeel warns you if the result contradicts the IP address.',
    bullets: [
      'Location data comes from an offline database that downloads itself',
      'A warning when geolocation is more than 50 km from the exit',
      'A warning when the time zone or languages don’t fit the country',
    ],
    link: 'How location values work',
    shotTitle: 'Profile editor · Proxy',
  },
  kill: {
    eyebrow: 'No direct fallback',
    title: 'A failing proxy blocks traffic. <span class="grad-cyan">It never leaks it.</span>',
    items: [
      'If the proxy check fails at launch, the profile doesn’t open unless you choose to override',
      'After launch, if the proxy stops working, every request fails instead of going direct: pages, workers, downloads',
      'With a proxy set, host names are resolved through the proxy, and UDP that can’t be proxied (such as WebRTC) is blocked',
      'Profiles with a failing proxy are flagged in the list while they are open',
    ],
  },
};

export type ProxiesStrings = typeof proxies;
export default proxies;
