// The documentation sidebar: sections, sub-groups and page order. Each `slug` is a page in src/content/docs
// (its front-matter `slug`), shown at /docs/<slug>. Labels come from the page's `nav` or `title` unless given here.
// External or non-collection pages use `href` + `label`.

export type DocsItem = { slug: string; label?: string } | { href: string; label: string };
export type DocsGroup = { heading?: string; items: DocsItem[] };
export type DocsSection = { heading: string; groups: DocsGroup[] };

export const DOCS_NAV: DocsSection[] = [
  {
    heading: 'Getting started',
    groups: [
      {
        items: [
          { slug: 'getting-started' },
          { slug: 'getting-started/install' },
          { slug: 'getting-started/account' },
          { slug: 'getting-started/first-profile' },
          { slug: 'getting-started/profile-list' },
          { slug: 'getting-started/keyboard-shortcuts' },
        ],
      },
    ],
  },
  {
    heading: 'Guides',
    groups: [
      {
        heading: 'Moving to PassKeel',
        items: [
          { slug: 'migrate' },
          { slug: 'migrate/adspower' },
          { slug: 'migrate/gologin' },
          { slug: 'migrate/multilogin' },
          { slug: 'migrate/dolphin-anty' },
          { slug: 'migrate/octo-browser' },
        ],
      },
      {
        heading: 'Profiles',
        items: [
          { slug: 'profiles/create' },
          { slug: 'profiles/fingerprint' },
          { slug: 'profiles/start-pages' },
          { slug: 'profiles/cookies' },
          { slug: 'profiles/extensions' },
          { slug: 'profiles/protection' },
          { slug: 'profiles/trash' },
          { slug: 'profiles/other-computers' },
        ],
      },
      {
        heading: 'Proxies',
        items: [
          { slug: 'proxies/add' },
          { slug: 'proxies/location' },
          { slug: 'proxies/choosing' },
          { slug: 'proxies/troubleshooting' },
        ],
      },
      {
        heading: 'Mails',
        items: [
          { slug: 'mails' },
          { slug: 'mails/accounts' },
          { slug: 'mails/reading-writing' },
          { slug: 'mails/aliases' },
          { slug: 'mails/focus' },
          { slug: 'mails/rules-contacts' },
          { slug: 'mails/team' },
        ],
      },
      {
        heading: 'Outreach',
        items: [
          { slug: 'outreach' },
          { slug: 'outreach/senders' },
          { slug: 'outreach/leads' },
          { slug: 'outreach/campaigns' },
          { slug: 'outreach/replies' },
        ],
      },
      {
        heading: 'Cloud sync',
        items: [
          { slug: 'sync/how-it-works' },
          { slug: 'sync/hand-over' },
          { slug: 'sync/versions' },
        ],
      },
      {
        heading: 'Teams & sharing',
        items: [
          { slug: 'teams/workspaces' },
          { slug: 'teams/sharing' },
          { slug: 'teams/activity-log' },
        ],
      },
      {
        heading: 'Automation',
        items: [
          { slug: 'automation' },
          { slug: 'automation/synchronizer' },
          { slug: 'automation/connect' },
        ],
      },
      {
        heading: 'Account & plans',
        items: [
          { slug: 'account/plans' },
          { slug: 'account/notifications' },
          { slug: 'account/security' },
          { slug: 'account/privacy' },
        ],
      },
      {
        heading: 'Keel Browser',
        items: [{ slug: 'keel-browser' }],
      },
    ],
  },
  {
    heading: 'Reference',
    groups: [
      {
        items: [
          { slug: 'local-api' },
          { slug: 'reference/api' },
          { slug: 'sdks' },
        ],
      },
    ],
  },
  {
    heading: 'Help',
    groups: [
      {
        items: [
          { slug: 'troubleshooting' },
          { slug: 'troubleshooting/support-bundle' },
          { slug: 'faq' },
          { href: '/release-notes', label: 'Release notes' },
        ],
      },
    ],
  },
];

/** Every collection slug in sidebar order (for previous/next links and the docs home). */
export const DOCS_ORDER: string[] = DOCS_NAV.flatMap((s) => s.groups.flatMap((g) => g.items))
  .filter((i): i is { slug: string; label?: string } => 'slug' in i)
  .map((i) => i.slug);
