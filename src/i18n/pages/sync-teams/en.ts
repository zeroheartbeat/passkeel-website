// Sync & teams product page strings, English (the original). Markup: src/views/SyncTeams.astro.
// de.ts / fr.ts have the same shape (type SyncTeamsStrings). Role names (Owner, Admin, Manager, Member) stay English
// as in the app.

const syncTeams = {
  meta: {
    title: 'Sync & teams',
    description: 'Encrypted cloud sync between your computers, automatic hand-over, team workspaces with roles and per-profile permissions, sharing with other accounts and transfers.',
  },
  hero: {
    area: 'Sync & teams',
    title: 'Your profiles on every computer,<br class="hidden sm:block" /> <span class="grad">and with your team</span>',
    lead: 'Profiles sync encrypted between your computers while you are signed in. Teams get workspaces, roles, per-profile permissions and an audit log.',
    checks: ['Encrypted before upload', 'Automatic hand-over', 'Roles and permissions', 'Share without passwords'],
    tabs: [
      { label: 'Sync', title: 'Sync status', desc: 'Profiles upload after a clean close and download before they open.', tag: 'Sync' },
      { label: 'Versions', title: 'Profile versions', desc: 'Paid plans keep the last 5 versions of every profile.', tag: 'Profile › Versions' },
      { label: 'Team', title: 'Team members and roles', desc: 'Owner, Admin, Manager and Member, with seats per plan.', tag: 'Team' },
      { label: 'Sharing', title: 'Share a profile', desc: 'Give access to a profile, not its passwords.', tag: 'Profile › Share' },
    ],
    stats: ['<b class="text-ink">AES-GCM</b> encryption', '<b class="text-ink">5</b> versions kept', '<b class="text-ink">10</b> members on Team', '<b class="text-ink">1</b> computer at a time'],
    compare: 'Compare plans',
  },
  sync: {
    eyebrow: 'Encrypted sync',
    title: 'Sign in on another computer <span class="grad">and your profiles are there</span>',
    lead: 'Every profile syncs by default while you are signed in, after the browser confirms a clean close, and downloads before it opens elsewhere. New profiles from your other computers appear by themselves.',
    bullets: [
      'Encrypted on your computer (AES-GCM) before upload; the server stores ciphertext and never receives your password',
      'Only the files a profile needs are synced, in chunks, sending only what changed',
      'A per-profile size cap (200 MB on Solo, 500 MB on Pro and up) and a warning that names the largest sites',
      'Paid plans keep the last 5 versions of each profile, to restore any of them',
      'Mark a profile “Only on this computer” and it never uploads',
    ],
    shotTitle: 'Profile versions',
    callout: ['Ciphertext only', 'on the server'],
  },
  handover: {
    eyebrow: 'Automatic hand-over',
    title: 'One profile, open <span class="grad">in one place at a time</span>',
    lead: 'Opening a profile takes a lock, so two computers never write to it at once. If it is open somewhere else, PassKeel tells you where and since when, and asks for it.',
    bullets: [
      '<b>Your own computers:</b> the other computer saves the profile, uploads it and closes it at once; then it opens here with its tabs and logins',
      '<b>A teammate’s computer:</b> they are asked to hand it over; by default it is handed over by itself after 10 minutes without input',
      '<b>A computer that went away:</b> after 10 minutes without a response, an admin can release its lock, with a warning that unsynced changes are lost',
    ],
    shotTitle: 'Open on this computer',
  },
  conflicts: {
    eyebrow: 'Safe by default',
    title: 'When two copies differ, <span class="grad">you decide</span>',
    lead: 'If a profile changed in two places, PassKeel never overwrites one with the other silently. It shows both copies and lets you choose, and an empty copy never replaces cloud data.',
    bullets: [
      'Both copies listed with where and when they changed',
      'Keep either one; the other is kept as a conflict version on every plan',
      'Cookie import and export on a closed profile wait for its sync to finish',
    ],
    shotTitle: 'Sync conflict',
  },
  teams: {
    eyebrow: 'Teams',
    title: 'Workspaces with <span class="grad">roles and seats</span>',
    lead: 'Create a team, invite people by e-mail, and give each one exactly the access they need. Members come with your plan (Pro: 3, Team: 10, Scale: 30), and Team and Scale can add more.',
    bullets: [
      'Per-group and per-profile permissions: view, open, edit settings, edit proxy, export cookies, delete, share',
      'Sensitive actions are permissioned separately: exporting cookies, seeing proxy passwords',
      'Audit log of sign-ins, opens and closes (who, when, from which computer), settings changes, exports and permission changes',
      'Removing a member ends their access at once, closes profiles they hold and rotates the keys they could use',
    ],
    shotTitle: 'Profile editor · Access',
  },
  roles: {
    title: 'Roles <span class="grad">at a glance</span>',
    items: [
      ['Owner', 'Everything, including billing, handing the team over and making admins.'],
      ['Admin', 'Every profile; invites people; changes roles of and removes managers and members.'],
      ['Manager', 'Works with the groups and profiles they are given; sees the audit log.'],
      ['Member', 'Opens and edits what they are given, within their permissions.'],
    ],
  },
  share: {
    eyebrow: 'Share and transfer',
    title: 'Share or transfer, <span class="grad">without passwords</span>',
    lead: 'Give someone a profile with its saved session: they open it and are already signed in, without ever seeing the password.',
    share: { file: 'Share profile', eyebrow: 'Share', title: 'Revocable access', text: 'Share a profile with a teammate, or with any other PassKeel account outside your workspace. Sharing is revocable at any time; when access ends, their copy is removed.' },
    transfer: { file: 'Transfer profile', eyebrow: 'Transfer', title: 'Hand it over for good', text: 'Hand a profile over to another account, on any plan with sync. The recipient accepts it, and the profile’s key is sealed to their account. Share and Transfer are right in the profile list.' },
  },
  plain: {
    title: 'Plainly stated: who can read synced data',
    text: 'Profile data and keys are encrypted on your computer and the server stores only ciphertext. So that a forgotten password can be reset by e-mail without losing your profiles, the service also keeps a sealed recovery copy of your account key, under a key held apart from the database and its backups and used only for resets. That means PassKeel could technically decrypt synced profiles; we tell you this up front. Profiles kept “Only on this computer” never reach us. <a href="{security}" class="link">Security details</a>.',
  },
};

export type SyncTeamsStrings = typeof syncTeams;
export default syncTeams;
