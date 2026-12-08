// Security page strings, English (the original). Markup: src/views/Security.astro. de.ts / fr.ts have the same shape.

const security = {
  meta: {
    title: 'Security',
    description: 'How PassKeel protects your profiles, keys and account: encryption before upload, secrets under Windows data protection, PIN-locked profiles, and how to report a vulnerability.',
  },
  hero: {
    eyebrow: 'Security',
    title: 'How your data <span class="grad">is protected</span>',
    lead: 'PassKeel holds logged-in sessions, which makes it worth attacking. Here is what we do about that, stated plainly, including the trade-off we chose.',
    crumb: 'Security',
  },
  /** [title, text] for the six cards (icons in the view, same order). */
  statements: [
    ['Encrypted before upload', 'Profile data and keys are encrypted on your computer (AES-GCM) before they sync. Our servers store ciphertext; someone with only a copy of our database could not read your profiles.'],
    ['Your password is never sent', 'Your password derives your keys on your computer (Argon2id). The server receives only a hash of a sign-in key derived from it.'],
    ['E-mail reset, stated plainly', 'So you can reset a forgotten password without losing profiles, the service keeps a sealed recovery copy of your account key, under a key held apart from the database and its backups and used only for resets. Every reset is logged and e-mailed to you. This means PassKeel could technically decrypt synced profiles.'],
    ['Secrets protected by Windows', 'Storage keys, proxy passwords, API keys and tokens on your computer are encrypted and protected by Windows data protection.'],
    ['PIN-locked profiles', 'Lock a profile with your 6-digit account PIN, asked every time it opens. Hide profiles until the PIN is entered.'],
    ['Activity and audit logs', 'Every change, open, export and import on your computer is logged. Teams get an audit log of sign-ins, opens and closes, exports and permission changes.'],
  ],
  appTitle: 'In the app',
  app: [
    'The local API listens only on 127.0.0.1, requires an API key, and refuses requests from web pages without one',
    'The browser engine opens no debugging port; automation connects only through PassKeel’s token-protected bridge',
    'Proxy passwords and storage keys reach the browser only through a private pipe, never a file or command line',
    'Updates are signed and verified before they install, with automatic rollback if an update fails',
    'Removing a team member rotates the keys of profiles they could access',
    'Two-step sign-in with an authenticator app (TOTP)',
  ],
  serversTitle: 'On our servers',
  servers: [
    'Servers in the European Union (Frankfurt, Germany)',
    'Encryption in transit and at rest; encrypted backups kept up to 30 days',
    'No plaintext profile data is sent to the server',
    'Profiles set to “Only on this computer” never reach us',
    'For security, abuse prevention and lawful requests, we record which computer and network address an account uses, as described in the privacy policy; never your browsing or profile contents',
  ],
  privacyLink: 'Read the privacy policy',
  report: {
    title: 'Report a <span class="grad">vulnerability</span>',
    /** {mail} is the address as a link; the subject stays “Security report” in every language so it is easy to sort. */
    text: 'If you believe you have found a security problem in PassKeel, the Keel engine or our servers, e-mail {mail} with “Security report” in the subject. Include steps to reproduce and the version you tested (Settings &gt; About &gt; Copy version details).',
    rules: [
      'Please give us reasonable time to fix the problem before sharing it publicly.',
      'Don’t access other people’s data, degrade the service, or test against accounts that aren’t yours.',
      'We will acknowledge your report and keep you informed.',
    ],
    note: 'We plan an independent security review before general availability. We don’t display certifications we don’t hold.',
  },
};

export type SecurityStrings = typeof security;
export default security;
