// /manage strings, English (the original). Markup: src/views/Manage.astro. de.ts / fr.ts have the same shape
// (type ManageStrings). Values may contain the same HTML tags as here.

const manage = {
  meta: {
    title: 'Manage your plan',
    description: 'Change, renew or cancel your PassKeel plan.',
  },
  eyebrow: 'Your plan',
  title: 'Opening the <span class="grad">customer portal</span>…',
  lead: 'Change your plan or seats, update your card, download invoices or cancel. Sign in with the e-mail you paid with; you’ll get a one-time code.',
  button: 'Open the customer portal',
  footer: 'Payments are handled by Polar, our payment provider. Questions: <a href="mailto:support@passkeel.com">support@passkeel.com</a>.',
};

export type ManageStrings = typeof manage;
export default manage;
