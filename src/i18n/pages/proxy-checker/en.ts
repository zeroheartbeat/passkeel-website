// Proxy checker page strings, English (the original). Markup: src/views/ProxyChecker.astro. de.ts / fr.ts have the
// same shape (type ProxyCheckerStrings). Formats and examples are code and stay as they are; app labels (Proxies,
// Add proxy, Check all...) are quoted as the app shows them. {fingerprints} is a link filled in by the view.

const proxyChecker = {
  meta: {
    title: 'Bulk proxy checker: check SOCKS5 and HTTP proxies safely',
    description: 'How to check proxies safely: bulk-check HTTP, HTTPS and SOCKS5 proxies on your own computer for free with PassKeel, see alive, latency, exit IP, country and network, and why pasting proxy passwords into online checkers is risky.',
  },
  hero: {
    eyebrow: 'Proxy checker',
    title: 'Check proxies in bulk, <span class="grad">without giving them away</span>',
    lead: 'A safe way to test HTTP, HTTPS and SOCKS5 proxies: on your own computer, so your proxy passwords never go to a stranger’s server. Free in the PassKeel desktop app.',
    download: 'Download PassKeel free',
    how: 'How to check proxies',
  },
  risk: {
    eyebrow: 'Before you paste',
    title: 'Why online proxy checkers <span class="grad">are risky</span>',
    paras: [
      'To test a proxy, a website has to connect to it from its own server. That means you hand it the full address, the user name and the password. Whatever the site promises, those lines now sit in its request logs, its database or its memory.',
      'A proxy login is as good as cash: anyone who has it can spend your paid traffic, get your proxy banned, or run their own traffic through an IP that’s tied to your accounts. Free checkers cost money to run, and some pay for it with what you paste.',
      'Checking from your own computer avoids all of that. The only parties that see the proxy are you, your proxy provider and the page the check fetches through it.',
    ],
    safeTitle: 'A safe check, in short',
    safe: [
      'Run the check on your own computer, not on someone else’s server',
      'Test through the proxy against a plain IP-echo page, and compare the exit IP with what you expected',
      'Look up the exit IP’s country and network from a local database',
      'Keep the passwords encrypted at rest, and out of logs and screenshots',
      'Re-check before you use a proxy: residential IPs change and plans expire',
    ],
  },
  formats: {
    eyebrow: 'Formats',
    title: 'Proxy list formats <span class="grad">PassKeel reads</span>',
    lead: 'One proxy per line. Blank lines and lines starting with # are skipped, duplicates are left out, and a line that can’t be read is reported with its line number.',
    head: ['Format', 'Example', 'Notes'],
    /** Notes for the five formats, in the order of the table. */
    notes: [
      'No login. The type comes from the list setting (HTTP unless you choose another).',
      'The most common provider format. The password may contain colons.',
      'URL style, as many providers show it.',
      'Address first, login after the @.',
      'Any format can start with http://, https:// or socks5:// to set the type per line.',
    ],
    types: 'Types: <b class="text-ink">HTTP</b>, <b class="text-ink">HTTPS</b> and <b class="text-ink">SOCKS5</b> (socks5h is read as SOCKS5). IPv6 addresses go in brackets: <code class="font-mono text-[14px]">[2001:db8::1]:1080</code>. SOCKS4 isn’t supported because it resolves host names on your own network.',
  },
  terms: {
    eyebrow: 'Reading the results',
    title: 'Alive, latency, exit IP <span class="grad">and anonymity</span>',
    items: [
      ['Alive', 'The proxy accepted the connection and the login, and passed a request through to the internet. “Dead” usually means a wrong address or port, a wrong password, or an expired plan.'],
      ['Latency', 'How long a request through the proxy takes, in milliseconds. Under 300 ms feels normal for browsing; a few seconds makes pages crawl.'],
      ['Exit IP and country', 'The address websites see when you use the proxy, and where it is. It can differ from the proxy’s own address: rotating and residential proxies exit somewhere else.'],
      ['Anonymity', 'Whether a website can tell you use a proxy. “Transparent” proxies pass your real IP on in headers, “anonymous” ones hide it but announce a proxy, “elite” ones look like a normal visitor. For browsing, also check that the exit IP isn’t a known datacenter.'],
    ],
  },
  how: {
    eyebrow: 'Free, on your computer',
    title: 'Check hundreds of proxies <span class="grad">in PassKeel</span>',
    lead: 'PassKeel’s proxy library checks your proxies from your own computer. Paste a whole list, and it checks 16 at a time and shows each result as it comes in.',
    steps: [
      ['Download', 'Install PassKeel for Windows from the Microsoft Store and create a free account in the app.'],
      ['Open Proxies', 'Choose Proxies in the sidebar.'],
      ['Paste your list', 'Choose Add proxy ▾ › Paste a list…, paste one proxy per line and pick the type for lines without one.'],
      ['Check', 'Keep “Check them after adding” ticked, or press Check all at any time.'],
    ],
    shotTitle: 'Proxies',
    results: [
      ['Working or not, and why', 'Can’t connect, needs a password, wrong password, too slow, address not found or wrong type.'],
      ['Speed', 'The latency of each proxy in milliseconds.'],
      ['Exit IP and location', 'The address websites will see, with country, region and city.'],
      ['Network', 'The provider network (ISP and ASN) the exit IP belongs to.'],
      ['On your computer', 'Checks go through the proxy to public IP-echo pages; the location comes from a database on your computer.'],
      ['Passwords stay encrypted', 'Stored encrypted on your computer, never shown in logs, left out of CSV exports.'],
    ],
    more: 'More about proxies in PassKeel',
    free: 'Free for 5 profiles, every feature included. Windows 10 and 11.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Proxy checker questions',
    items: [
      { q: 'Is there a free online proxy checker I can trust with my proxies?', a: 'An online checker has to connect to your proxy from its own server, so it needs the full address and the password. Even an honest site keeps them in its logs or memory, and anyone who has them can use your paid traffic. Check proxies from your own computer instead.' },
      { q: 'How do I check many proxies at once?', a: 'In PassKeel, open <b>Proxies</b>, choose <b>Add proxy ▾ › Paste a list…</b>, paste one proxy per line, keep <b>Check them after adding</b> ticked, and add them. Later, <b>Check all</b> checks the whole list again, or select rows and choose <b>Check</b>. PassKeel checks 16 proxies at a time.' },
      { q: 'Which proxy types does PassKeel check?', a: 'HTTP, HTTPS and SOCKS5 (socks5h is read as SOCKS5), with or without a user name and password. SOCKS4 isn’t supported: it resolves host names on your computer, which leaks the sites you visit to your own network.' },
      { q: 'Does PassKeel show the anonymity level of a proxy?', a: 'No. It shows whether the proxy works, its speed, the exit IP websites will see, where that IP is (country, region, city) and which network it belongs to. That tells you the location and the network a site will see. Proxies that pass your real IP on in headers are rare among paid providers.' },
      { q: 'Do my proxy passwords leave my computer?', a: 'Not to check a proxy: the check runs on your computer, through the proxy, to public IP-echo pages (ipify, Amazon’s checkip, icanhazip), and the location comes from a database stored on your computer. Passwords are stored encrypted on your computer. If you sync a profile to your account, its proxy settings travel inside that profile’s encrypted sync data, like the rest of the profile.' },
      { q: 'Is PassKeel’s proxy checker free?', a: 'Yes. PassKeel is free for 5 profiles with every feature included, proxy checks among them. It runs on Windows 10 and 11.' },
      { q: 'What does “Not working” mean?', a: 'PassKeel tells you why in plain words: it can’t connect, it needs a password, the password is wrong, it’s too slow, the address wasn’t found, or the type is wrong (for example a SOCKS5 proxy added as HTTP).' },
      { q: 'Why does the proxy’s location matter for my browser?', a: 'Sites compare your IP’s location with your browser’s time zone and languages. In PassKeel, each profile’s time zone, languages and location follow its proxy’s exit by default. <a class="link" href="{fingerprints}">How fingerprints work in PassKeel</a>.' },
    ],
  },
};

export type ProxyCheckerStrings = typeof proxyChecker;
export default proxyChecker;
