// Pricing page strings, English (the original). Markup: src/views/Pricing.astro. de.ts / fr.ts have the same
// shape (type PricingStrings). Plan numbers and their texts come from src/lib/plans.ts with the words in
// client-<locale>.ts; {save}, {teamSeat}, {teamMax}, {scaleSeat}, {scaleMax}, {max}, {sales}, {date}, {version} and {contact} are filled in by the view.

const pricing = {
  meta: {
    title: 'Pricing',
    description: 'PassKeel pricing: Free for 5 profiles; Solo $7 for 50 profiles; Pro $19 for 200 with Outreach; Team $49 for 1,000 profiles and 10 members; Scale $129 for 5,000. About 30% off yearly. Keel browser is free.',
  },
  hero: {
    eyebrow: 'Product pricing',
    title: '50 profiles for $7.<br class="hidden sm:block" /> <span class="grad">Teams of 10 from $49.</span>',
    lead: 'Every plan has the anti-detect browser, proxies, extensions and Mails. Paid plans add profiles, members and encrypted sync, then the local API, the recorder and schedules, and Outreach. Everyone starts free.',
    nav: 'Pricing sections',
    navPlans: 'PassKeel plans',
    navCompare: 'How we compare',
    navProducts: 'Free products',
    subscribed: 'Already subscribed?',
    manage: 'Manage or change your plan',
  },
  /** Plan blurbs by plan id. */
  blurbs: {
    free: 'The browser, proxies and Mails, for a handful of profiles.',
    solo: 'For one person running many accounts.',
    pro: 'For power users and small crews.',
    team: 'For agencies and teams sharing profiles.',
    scale: 'For large operations.',
  } as Record<string, string>,
  plans: {
    launch: 'Launch pricing: early customers keep these prices for life',
    billing: 'Billing period',
    monthly: 'Monthly',
    yearly: 'Yearly',
    save: 'about {save}% off',
    popular: 'Most popular',
    /** true: "$5"; false: "5 $" (the dollar sign after the number). */
    currencyFirst: true,
    perMonth: '/ month',
    rows: { profiles: 'Browser profiles', seats: 'Members', mail: 'Mail accounts', storage: 'Sync storage' },
    startFree: 'Download and start free',
    seats: 'Members',
    seatsHelp: 'You can change members later',
    choose: 'Choose {plan}',
    freeNote: 'Free for as long as you like.',
    paidNote: 'Checkout opens soon. Launch prices are locked for early customers.',
    buyNote: 'You’ll enter your e-mail at checkout. Use the e-mail you use (or will use) for PassKeel.',
    everyPlan: 'Every plan includes the anti-detect browser, proxies, extensions and Mails. Outreach sending limits are the same on every plan.',
    moreMembers: 'Need more members than your plan allows ({teamMax} on Team, {scaleMax} on Scale)? Contact us at {sales} for a custom plan.',
    foot: 'Prices in US dollars, before any taxes. Checkout isn’t open yet: start on Free today, then upgrade in the app when paid plans go on sale. Early customers keep these launch prices for life.',
  },
  compare: {
    hide: 'Hide detailed comparison',
    intro: 'Every limit and feature, plan by plan. Questions? <a href="{contact}" class="link">Ask us</a>.',
    caption: 'Plan comparison',
    plans: 'Plans',
    popular: 'Popular',
    included: 'Included',
    notIncluded: 'Not included',
    groups: {
      price: 'Price (US dollars)',
      limits: 'Limits',
      profiles: 'Browser profiles',
      sync: 'Sync and teams',
      automation: 'Automation',
      outreach: 'Outreach',
    },
    /** One line under the Outreach group of the comparison table. */
    outreachNote: 'Cold-email campaigns sent from your own verified domain, with the replies inside PassKeel.',
    rows: {
      monthly: 'Billed monthly, per month',
      annual: 'Billed yearly, per month',
      annualTotal: 'Billed yearly, once a year',
      extraSeats: 'Extra members',
      profiles: 'Browser profiles',
      seats: 'Team members included',
      mail: 'Mail accounts in Mails',
      storage: 'Encrypted sync storage',
      profileCap: 'Size limit per synced profile',
      versions: 'Earlier versions kept per profile',
      launchLimits: 'Daily launch limits',
      none: 'None',
      leads: 'Leads stored',
      badge: '“Sent with PassKeel” line',
      sendingLimits: 'Sending limits',
      same: 'Same on every plan',
    },
    features: {
      profiles: ['Consistent fingerprints, proxies, cookies and extensions', 'Templates, groups, tags and bulk actions', 'Import profiles, cookies and extensions', 'PIN-locked and hidden profiles', 'Mails: your mail accounts inside PassKeel'],
      sync: ['Encrypted sync between your computers', 'Automatic hand-over', 'Team workspaces, roles and per-profile permissions', 'Share with any PassKeel account', 'Transfer a profile to another account'],
      /** Plans with the local API. */
      api: ['Local API with an API key, SDKs, Puppeteer, Playwright, Selenium'],
      /** Every plan. */
      always: ['Window synchronizer'],
      /** Plans with the recorder. */
      recorder: ['No-code recorder', 'Schedules'],
    },
  },
  others: {
    eyebrow: 'Side by side',
    title: 'How PassKeel compares',
    lead: 'What a similar number of profiles costs per month, from public price pages.',
    items: [
      { band: '10–50 profiles', us: '$7', usNote: 'for 50 profiles (Solo)', them: 'About $9 for 10 profiles at AdsPower, GoLogin and Multilogin.' },
      { band: '100–200 profiles', us: '$19', usNote: 'for 200 profiles (Pro)', them: '$36 for 100 profiles at AdsPower; €79 for 200 profiles at Octo Browser.' },
      { band: 'Teams', us: '$49', usNote: 'for 1,000 profiles and 10 members (Team)', them: '$159 for 300 profiles at Dolphin Anty; €169 for 600 profiles at Octo Browser.' },
      { band: 'Free plan', us: '5', usNote: 'profiles, no daily launch limits', them: '2–3 profiles on most other free plans.' },
    ],
    note: 'Compared on {date} from public price pages, monthly billing; prices change. Product names belong to their owners.',
    /** PRICES_COMPARED_ON in consts.ts is English ("4 December 2026"); translations show this date instead. */
    date: '',
  },
  products: {
    eyebrow: 'Free products',
    title: 'Free to get, today',
    heading: 'PassKeel and Keel',
    count: '2 products',
    passkeel: 'The browser profile manager: isolated profiles, consistent fingerprints, proxies, encrypted sync and automation.',
    free: 'Free',
    passkeelPrice: 'for 5 profiles, with proxies, extensions and Mails',
    keel: 'Our Chromium 160-based browser for Windows, with Memory Saver on by default and Gemini, Lens, Shopping and Privacy Sandbox Topics switched off.',
    keelPrice: '{version} in the Microsoft Store',
    learnMore: 'Learn more',
    bigTitle: 'Bigger operations',
    bigText: 'Need more than 5,000 profiles, 200 GB of sync storage or {max} members, or a paid plan before checkout opens? Tell us what you run at {sales} and we’ll set it up.',
    contact: 'Contact us',
  },
  faq: {
    title: 'Pricing questions',
    lead: 'Plans, billing, members, limits and the free Keel browser.',
    items: [
      { q: 'Can I buy a paid plan today?', a: 'Not yet. Checkout opens soon. Until then everyone starts on Free. When checkout opens, early customers get the launch prices shown here, locked for life. If you need more room before then, <a class="link" href="{contact}">contact us</a>.' },
      { q: 'What does “launch pricing” mean?', a: 'Customers who subscribe at launch keep the price they signed up at for as long as they stay subscribed, even if our prices go up later.' },
      { q: 'What does each plan include?', a: 'Every plan, Free included, has the anti-detect browser, proxies, extensions, the window synchronizer and Mails. Solo adds encrypted sync and the local API with an API key (browser automation through it). Pro adds the recorder and schedules, and Outreach. Team and Scale add more members and let you remove the “Sent with PassKeel” line from Outreach mail. Profiles, members, mail accounts, sync storage and Outreach leads grow with the plan.' },
      { q: 'What is Outreach?', a: 'Cold-email campaigns sent from your own verified domain, with the replies arriving inside PassKeel. It is on Pro, Team and Scale; the plan sets how many leads you can store, and the sending limits are the same on every plan. On Pro, Outreach mail carries a short “Sent with PassKeel” line; on Team and Scale you can remove it.' },
      { q: 'Why is yearly billing cheaper?', a: 'One payment a year instead of twelve. Yearly works out at about {save}% less than paying monthly.' },
      { q: 'Does the Free plan limit how often I can open profiles?', a: 'No. Free has no daily launch limits. Open your 5 profiles as often as you like.' },
      { q: 'Do I need an account for the Free plan?', a: 'Yes. Every user, Free included, has an account: create it inside the PassKeel app. It is what makes sync, sharing and plan limits work. No card is needed.' },
      { q: 'What counts as a profile?', a: 'Every profile you keep, synced or kept only on one computer, counts toward your plan. Profiles in the trash are restorable for 30 days and still count.' },
      { q: 'What is a team member?', a: 'A person in your team workspaces, the owner included. Free and Solo are for one person, Pro includes 3 members, Team includes 10 and Scale 30. You can add members on Team at {teamSeat} a month each, up to {teamMax} in all, and on Scale at {scaleSeat} a month each, up to {scaleMax} in all; for more, <a class="link" href="{contact}">contact us</a> about a custom plan. Computers aren’t counted.' },
      { q: 'What happens if I go over a limit?', a: 'Limits are checked by our server. Creating more profiles than your plan allows is refused, and PassKeel tells you which limit you reached and what you are using. Nothing is deleted.' },
      { q: 'Is the Keel browser free?', a: 'Yes. The standalone Keel browser is free for Windows. It needs no account and has no plan. PassKeel includes its own copy of Keel, so you don’t need to install it separately.' },
    ],
  },
};

export type PricingStrings = typeof pricing;
export default pricing;
