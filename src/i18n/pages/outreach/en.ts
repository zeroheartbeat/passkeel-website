// Outreach product page strings, English (the original). Markup: src/views/Outreach.astro. de.ts / fr.ts / es.ts
// have the same shape (type OutreachStrings). Facts: passkeel-dev 2.5.0 (eb6d254), docs/OUTREACH_DESIGN.md,
// OUTREACH_V2_CONTRACT.md and app/ui/src/lib/strings-outreach.ts. Links inside text use {name} paths that the view
// passes through lp(). App labels are quoted as the app shows them.

const outreach = {
  meta: {
    title: 'Outreach',
    description: 'Outreach in PassKeel: personal cold emails from your own-domain mail accounts, at a steady pace in each lead’s working hours, stopping for anyone who replies or unsubscribes, with the replies inside PassKeel. Pro and up.',
  },
  hero: {
    area: 'Outreach',
    title: 'Cold email, one person at a time.<br class="hidden sm:block" /> <span class="grad">From your own domain.</span>',
    lead: 'Write to the leads you choose from your own mail accounts, like a mail app. PassKeel sends <b class="font-semibold text-ink">a personal email to each one, at a steady pace in their working hours</b>, stops for anyone who replies or unsubscribes, and keeps the replies next to the campaign.',
    checks: ['Your own domain and mailbox', 'Each lead’s own time zone', 'Stops on reply', 'Unsubscribe in every email'],
    tabs: [
      { label: 'Campaigns', title: 'Every campaign at a glance', desc: 'Status, sender, progress, replies and the next email of each campaign.', tag: 'Outreach › Campaigns' },
      { label: 'Write', title: 'Write it like an email', desc: 'One compose card: From, To, Subject, a toolbar and your signature.', tag: 'New campaign › Email' },
      { label: 'Start', title: 'Know when it goes', desc: 'A summary with Change links and a timeline in each lead’s own time.', tag: 'New campaign › Start' },
      { label: 'Replies', title: 'Answer in place', desc: 'Replies open as conversations, answered from the same account.', tag: 'Outreach › Replies' },
    ],
    stats: ['<b class="text-ink">Pro</b> and up', '<b class="text-ink">10,000</b> leads on Pro', '<b class="text-ink">2–7 min</b> between emails', '<b class="text-ink">0</b> open tracking'],
    guide: 'Read the Outreach guide',
  },
  why: {
    eyebrow: 'Why Outreach in PassKeel',
    title: 'Cold email that reads <span class="grad">like you wrote it yourself</span>',
    lead: 'Outreach sends from the same mail accounts you already read in Mails, through their own network, one email at a time. No shared sending servers, no lists of addresses in one message.',
    own: ['Your own mailbox', 'Campaigns go out from a mail account on your own domain, verified once with a code. Replies land in that mailbox.'],
    pace: ['A human pace', 'Working days and hours in each lead’s time zone, a few minutes apart, within a small daily limit per account.'],
    stop: ['Stops by itself', 'A reply, an unsubscribe or a bounce takes the lead out at once. Too many bounces or unsubscribes pause the campaign.'],
  },
  senders: {
    eyebrow: 'Senders',
    title: 'Send from <span class="grad">a domain that is yours</span>',
    lead: 'A sender is a mail account in Mails on your own domain. Pick it in the From list of a new campaign and confirm a 6-digit code that PassKeel sends from the address to itself.',
    bullets: [
      'The <b>From</b> list is searchable by name, address or domain, and marks senders that are <b>Verified</b>, <b>Not verified yet</b> or <b>Can’t send</b>',
      'PassKeel finds the code in the mailbox itself (inbox, junk or sent), so you rarely type it',
      'Free mailboxes like Gmail, Outlook.com or Yahoo can’t send campaigns: it protects your accounts and the people you write to',
      'Your domain’s SPF, DKIM and DMARC are checked once a day, with tips when something is weak',
      'Each account sends up to 30 emails a day by default (at most 50); new accounts start at 10 and rise by 5 a week',
    ],
    link: 'Senders and verification',
    shotTitle: 'New campaign · From',
  },
  leads: {
    eyebrow: 'Leads',
    title: 'Your leads stay <span class="grad">yours, and encrypted</span>',
    lead: 'Import leads from a CSV file or paste them, match the columns, and say where you found them. They are kept on your computers, encrypted.',
    bullets: [
      'Fields for name, company, role, city, country, tags and your own custom fields, used in the email',
      '<b>Found via</b> records where you found each lead; it goes into the footer of every email',
      'A <b>Do not contact</b> list that nothing overrides: unsubscribes, removal requests and hard bounces join it by themselves',
      'Country rules leave out leads who need prior consent, personal addresses where the law asks for it, and anyone emailed in the last 90 days',
      'Filter by engagement: replied, clicked, no response, bounced or unsubscribed',
    ],
    link: 'Import and manage leads',
    shotTitle: 'Outreach · Leads',
  },
  email: {
    eyebrow: 'The Email step',
    title: 'Write it <span class="grad">like in a mail app</span>',
    lead: 'The Email step of a new campaign is one compose card. What you write is the email each lead gets, with their own details filled in.',
    items: [
      ['mail', 'From and To', 'From is a searchable list of your senders; To shows who gets it, with Change to go back to the leads.'],
      ['file', 'A familiar toolbar', 'Bold, Italic, Link, List, Insert field for the lead’s details, and Templates with a starter email.'],
      ['eye', 'Preview as a lead', 'Switch from Write to Preview as and pick a lead to see exactly what they get.'],
      ['zap', 'Parts to fill in', 'The starter’s [bracketed] parts are highlighted until you replace them with your own words.'],
      ['lock', 'Signature and footer', 'Your signature under the message, and a locked footer with your company, address, privacy line and unsubscribe link.'],
      ['check', 'Before you start', 'A checklist beside the card: what is fine, what to fix, and Show me to jump to it. Then Send me a test.'],
    ] as [string, string, string][],
    shotTitle: 'New campaign · Email',
  },
  start: {
    eyebrow: 'The Start step',
    title: 'See exactly <span class="grad">when the first emails go</span>',
    lead: 'Before anything is sent, the Start step sums up the campaign and shows when the first emails go out, in each lead’s own time.',
    bullets: [
      '<b>Ready to start</b>: who, from, the email, link tracking and the pace, each with a <b>Change</b> link',
      '<b>When</b>: <b>Start now</b> or <b>Schedule…</b> a date and time, with a timeline of the first emails in each lead’s own time',
      'A short confirmation that these are business contacts you may lawfully email; <b>What this means</b> explains it',
      '<b>Sends from this computer while PassKeel is open</b>: if it’s closed, sending pauses and picks up later',
      'While something needs fixing, <b>Start campaign</b> stays unavailable and the reason is shown in red beside it, with a link to the fix',
    ],
    link: 'Create a campaign',
    shotTitle: 'New campaign · Start',
  },
  replies: {
    eyebrow: 'Replies',
    title: 'Replies come back <span class="grad-cyan">to the campaign</span>',
    lead: 'Every reply is a conversation you can read and answer in Outreach, from the same account, in the same thread, like a reply in Mails.',
    items: [
      'A lead who replies is taken out of the campaign at once, for any reply',
      'Replies like “unsubscribe” or “remove me” add the address to Do not contact',
      'Label replies Interested, Meeting booked, Not now or Wrong person',
      'Filter by New, Waiting for your answer or All',
      'Each campaign shows contacted, sent today, replies, unsubscribes, bounces and, if you tag links, visits to your website',
      'The notification center tells you when a campaign finishes or pauses itself',
    ],
    link: 'Run a campaign and answer replies',
    shotTitle: 'Outreach · Replies',
  },
  rules: {
    eyebrow: 'Built in, can’t be switched off',
    title: 'The rules that keep <span class="grad">your domain trusted</span>',
    cards: [
      ['shield', 'Unsubscribe in every email', 'A one-click unsubscribe link and header, your company name and postal address, and a privacy line explaining why they got it.'],
      ['clock', 'Steady, not bulk', 'A random 2 to 7 minutes between emails, working hours only, and at most 200 a day for the whole workspace.'],
      ['zap', 'Pauses itself', 'At 3% bounces, 5% unsubscribes, or when the mail provider refuses a send or the domain’s checks start failing.'],
      ['eye', 'No open tracking', 'No tracking pictures and no read receipts, ever. Replies are the measure; tagging links is optional.'],
    ] as [string, string, string][],
  },
  broadcasts: {
    title: 'Broadcasts too',
    text: 'One message to the leads you pick by rules or tags, sent at campaign pace. Everyone gets their own email, never a list of addresses.',
  },
  plans: {
    eyebrow: 'Outreach on Pro and up',
    title: 'Plans differ in <span class="grad">how many leads you keep</span>',
    lead: 'Pro, Team and Scale include Outreach with the same sending limits. Free and Solo show it, so you can see what it does before you upgrade.',
    items: [['Pro', '10,000'], ['Team', '50,000'], ['Scale', '200,000']] as [string, string][],
    unit: 'leads stored',
    link: 'Compare plans',
  },
  faq: {
    title: 'Outreach questions',
    items: [
      { q: 'Which plans include Outreach?', a: 'Pro, Team and Scale. They store up to 10,000, 50,000 and 200,000 leads, and the sending limits are the same on all three. On Free and Solo, Outreach shows what it does and offers See plans. <a class="link" href="{pricing}">Compare plans</a>.' },
      { q: 'Which addresses can send?', a: 'A mail account in Mails on your own domain, confirmed once with a 6-digit code. Free mailboxes such as Gmail, Outlook.com or Yahoo can’t send campaigns. Accounts signed in with Google can send once Google has approved PassKeel; until then, add the account with an app password.' },
      { q: 'Does it send from PassKeel’s servers?', a: 'No. Campaign emails go out through your own mail account, over its own network, from your computer while PassKeel is open. They also count toward that account’s sending limit, and a campaign always leaves room for your ordinary mail.' },
      { q: 'Can I send follow-ups?', a: 'Not yet. A campaign sends one personal email to each lead and stops for anyone who replies. You answer replies in Outreach.' },
      { q: 'Who may I email?', a: 'Business contacts you may lawfully write to, at their work address. PassKeel leaves out leads in countries that need prior consent unless you recorded it, personal addresses where the law asks for consent, anyone on Do not contact and anyone emailed in the last 90 days. Bought consumer lists and scraped personal addresses are not allowed. See the <a class="link" href="{aup}">acceptable use policy</a>.' },
      { q: 'Do you track opens?', a: 'No. There are no tracking pictures and no read receipts. If you turn on Tag links, PassKeel adds a short reference to each web link, so you can see which pages of your website a lead visited from it.' },
    ],
  },
};

export type OutreachStrings = typeof outreach;
export default outreach;
