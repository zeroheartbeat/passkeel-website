// Contact page strings, English (the original). Markup: src/views/Contact.astro. de.ts / fr.ts have the same shape.
// cards: [title, text, e-mail subject]; the addresses come from SITE in src/consts.ts.

const contact = {
  meta: {
    title: 'Contact',
    description: 'Contact the PassKeel team at Vanguard Systems Group LLC: support, plans, privacy and abuse reports.',
  },
  hero: {
    eyebrow: 'Company',
    title: 'Contact <span class="grad">us</span>',
    lead: 'PassKeel and Keel are made by Vanguard Systems Group LLC. Pick the address that fits; every message is read by a person.',
    crumb: 'Contact',
  },
  cards: {
    support: ['Product support', 'Problems, questions, bug reports. Attach a support bundle if you can.', 'PassKeel support'],
    sales: ['Plans and teams', 'More profiles or members (over 100), team setups, paid plans before checkout is live.', 'PassKeel plans'],
    privacy: ['Privacy requests', 'Access, correction or deletion of your personal data.', 'Privacy request'],
    abuse: ['Report abuse', 'Misuse of PassKeel that breaks the acceptable use policy.', 'Abuse report'],
  },
  security: 'Security vulnerabilities: please follow the steps on our <a href="{security}" class="link">Security page</a>.',
};

export type ContactStrings = typeof contact;
export default contact;
