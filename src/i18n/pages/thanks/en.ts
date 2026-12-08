// /thanks strings, English (the original). Markup: src/views/Thanks.astro. de.ts / fr.ts have the same shape
// (type ThanksStrings). Values may contain the same HTML tags as here.

const thanks = {
  meta: {
    title: 'Payment received',
    description: 'Your PassKeel plan follows the e-mail you entered at checkout.',
  },
  hero: {
    eyebrow: 'Thank you',
    title: 'Payment received. <span class="grad">Check your e-mail.</span>',
    lead: 'We’ve sent a message to the e-mail you entered at checkout. Your plan belongs to that e-mail address.',
  },
  nextAria: 'What happens next',
  existing: {
    title: 'Already have a PassKeel account with that e-mail?',
    text: 'Your plan is active. Open PassKeel: your new limits arrive within a minute, at the app’s next check-in.',
  },
  newUser: {
    title: 'New to PassKeel?',
    text: 'Get PassKeel from the Microsoft Store and create your account with the same e-mail; your plan is applied once you confirm it.',
  },
  footer: 'Polar, our payment provider and merchant of record, sends your receipt separately. Used a different e-mail by mistake, or paid twice? Write to <a href="mailto:support@passkeel.com" class="link">support@passkeel.com</a> and we’ll sort it out.',
};

export type ThanksStrings = typeof thanks;
export default thanks;
