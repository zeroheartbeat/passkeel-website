// /account ("Manage plan") strings, English (the original). Markup: src/views/Account.astro. de.ts / fr.ts have
// the same shape (type AccountStrings). Values may contain the same HTML tags as here; {pricing} is filled in by
// the view with the localised /pricing path, so keep it as written.

const account = {
  meta: {
    title: 'Manage your plan',
    description: 'Buy a PassKeel plan with the e-mail of your PassKeel account; the plan follows the e-mail. Change or cancel it in Polar’s customer portal.',
  },
  hero: {
    eyebrow: 'Account',
    title: 'Manage your <span class="grad">PassKeel plan</span>',
    lead: 'Your plan follows the e-mail you pay with. Accounts are created in the PassKeel app; subscriptions are managed in Polar’s customer portal.',
    crumb: 'Manage plan',
  },
  billing: {
    title: 'Manage your plan',
    steps: [
      '<b class="text-ink">Buy on the <a href="{pricing}" class="link">pricing page</a></b> with the e-mail of your PassKeel account. You enter the e-mail at Polar’s checkout; no sign-in here.',
      '<b class="text-ink">The plan follows the e-mail.</b> If an account with that e-mail exists, it moves to the new plan within seconds and the app picks it up at its next check-in.',
      '<b class="text-ink">New e-mail?</b> Get PassKeel from the Microsoft Store and create your account in the app with that same e-mail; the plan is applied once you confirm the address.',
    ],
    portalButton: 'Manage subscription',
    download: 'Download PassKeel',
    note: 'To change or cancel a subscription, write to <a href="mailto:support@passkeel.com" class="link">support@passkeel.com</a> from the e-mail you paid with.',
    /** Replaces `note` (as plain text) once the customer portal link is known. */
    noteWithPortal: 'Manage subscription opens Polar’s customer portal: sign in there with the e-mail you paid with (a one-time code), then change or cancel your plan and see invoices.',
  },
  cards: [
    { title: 'Change or cancel a plan', text: 'In Polar’s customer portal: sign in there with the e-mail you paid with (it sends a one-time code). Cancelling keeps your plan until the end of the paid period, then you’re on Free. Nothing is deleted.' },
    { title: 'Receipts and invoices', text: 'Polar, our payment provider and merchant of record, e-mails your receipts. Invoices are in the customer portal too.' },
    { title: 'Bought twice, or with the wrong e-mail?', text: 'Write to <a href="mailto:support@passkeel.com" class="link">support@passkeel.com</a>. We refund duplicate purchases and can move a plan to the right account.' },
    { title: 'Your account lives in the app', text: 'Open <b>Account</b> from the menu (or Ctrl+9): e-mail and verification, plan and usage, your computers, sign-in sessions, two-step sign-in and account deletion.' },
    { title: 'Forgot your password', text: 'Choose <b>Forgot password?</b> on the app’s sign-in page. We e-mail a single-use link; your synced profiles stay usable after the reset.' },
    { title: 'Delete your account', text: 'In the app: Account &gt; delete account. There is a 7-day grace period; after it, your data is erased and synced profiles become unreadable. Cancel any paid subscription first, in the customer portal.' },
  ],
};

export type AccountStrings = typeof account;
export default account;
