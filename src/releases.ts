// Release notes, newest first. PassKeel and Keel Browser are distributed through the Microsoft Store (updates arrive
// through the Store); the site no longer offers setup files or their SHA-256. Add an entry for each release; bump
// STORE.passkeel.version in consts.ts only when that version is live in the Store.
// earlier: a trial/test build from before the first public release; listed under "Earlier test builds".
export type Release = { version: string; tag: string; date: string; notes: string[]; earlier?: boolean };

export const RELEASES: Release[] = [
  {
    version: '2.1.4', tag: 'v2.1.4', date: '2026-12-11',
    notes: [
      'After you enter your PIN, PassKeel doesn’t ask for it again for 5 minutes: locked profiles open, locks change and hidden profiles show without asking. Locking Windows, Hide hidden profiles now and closing PassKeel end those 5 minutes early. Automation and the API still pass the PIN with each request.',
      'Microsoft Store version: Windows keeps the files PassKeel creates in the Store app’s own storage, so uninstalling or resetting the Store app removes them. Profiles you sync come back from your account when you sign in again.',
      'Use either the setup version or the Store version, not both. Installing over an earlier version keeps your profiles and settings; the Keel engine (Chromium 160.0.8180.0) is still included.',
    ],
  },
  {
    version: '2.1.3', tag: 'v2.1.3', date: '2026-12-05',
    notes: [
      'When a profile is too big for your plan’s sync size, the message names the plan that would fit, and you can choose not to sync a site’s offline data (for example a web app’s cache). That data stays on this computer.',
      'Moving from GoLogin, Dolphin Anty or Octo Browser: their profile lists from the API, and their proxy formats, import without fixing them by hand. Multilogin and Octo’s own encrypted export files get a clear message saying what to import instead.',
      'A profile you delete forever is removed from your account’s cloud too, so it doesn’t come back on your other computers.',
      'A profile you last used on this computer opens straight away instead of downloading again.',
      'When you open a locked profile, the PIN prompt closes as soon as your PIN is accepted and the profile’s row shows the download.',
      'Signing out first finishes uploading profiles you just closed.',
    ],
  },
  {
    version: '2.1.2', tag: 'v2.1.2', date: '2026-12-04',
    notes: [
      'You’re told when a profile is shared or transferred to you: a count on Team, a banner on Profiles, a Windows notification and an e-mail. Turn them off in Settings › Notifications › Shares and transfers.',
      'Shared profiles look different: a ‘Shared · Can edit’ (or Can open) badge in the list and the profile header, and only the owner can delete one or change its sync. The new Shared with me chip shows only them.',
      'Team › Transfers has two parts, Waiting for you and Sent by you. After you accept, the profile is in your list right away.',
      'Fixes: profiles shared with you show in your list even if you aren’t in a team; accepting a transfer of a large profile no longer times out.',
      'A change for the Microsoft Store version that kept all data in the PassKeel folder under %LOCALAPPDATA% was in this build, but the Store never served 2.1.2 or 2.1.3. See 2.1.4.',
      'Use either the setup version or the Store version, not both. Installing over 2.1.1 keeps your profiles and settings; the Keel engine (Chromium 160.0.8180.0) is still included.',
    ],
  },
  {
    version: '2.1.1', tag: 'v2.1.1', date: '2026-12-04',
    notes: [
      'Fixes: on a computer shared by several PassKeel accounts, profiles kept ‘Only on this computer’ could show under another account. They now always stay with the account they belong to.',
      'A profile locked with an account’s PIN or password always stays with that account.',
      'If several PassKeel accounts use the same computer, sign in to your own account before you install 2.1.1: when it first starts, profiles on the computer that aren’t linked to an account yet go to the account that is signed in.',
      'Installing over 2.1.0 keeps your profiles and settings. The Keel engine (Chromium 160.0.8180.0) is still included, so PassKeel works straight after it is installed.',
      'This was the first version in the Microsoft Store; the Store installs later versions for you when they are live there.',
    ],
  },
  {
    version: '2.1.0', tag: 'v2.1.0', date: '2026-12-04',
    notes: [
      'The first public release. Windows 10 and 11 (64-bit), per-user setup; the Keel engine (Chromium 160.0.8180.0) is included, so PassKeel works straight after it is installed.',
      'New plans: Free (5 profiles), Solo ($5 a month, 50 profiles), Pro ($15, 200 profiles, 3 seats), Team ($39, 1,000 profiles, 10 seats) and Scale ($99, 5,000 profiles, unlimited seats), with lower prices billed yearly.',
      'Every plan has every feature: the local API and automation, the window synchronizer, the recorder and schedules, cloud sync, workspaces and sharing outside your workspace. Account › Plan shows your limits and compares the plans.',
      'A new PassKeel logo in the app, the taskbar, the tray and the installer.',
      'The About page lists support (support@passkeel.com) and the company, Vanguard Systems Group LLC.',
    ],
  },
  {
    version: '0.2.0 trial 18', tag: 'trial18', date: '2026-12-03', earlier: true,
    notes: [
      'An anonymous install ping when PassKeel starts: a random install ID, the app version and the Windows version. Turn it off in Settings › Privacy or with PASSKEEL_NO_TELEMETRY=1.',
      'Includes everything below.',
    ],
  },
  {
    version: '0.2.0 trial 17', tag: 'trial17', date: '2026-12-03', earlier: true,
    notes: [
      'Share… and Transfer… from the profile list and the profile panel, also for several profiles at once.',
      'Plain-language sharing errors.',
    ],
  },
  {
    version: '0.2.0 trial 16', tag: 'trial16', date: '2026-12-03', earlier: true,
    notes: [
      'Proxies have names and can be edited.',
      'The location database downloads itself, so profiles match their proxy’s time zone and language from the first check.',
      'Includes trial 15’s fixes and Keel engine r4.',
    ],
  },
  {
    version: '0.2.0 trial 15', tag: 'trial15', date: '2026-12-02', earlier: true,
    notes: [
      'A profile open on another of your computers closes there at once when you ask for it, after it is saved and uploaded.',
      'Cookie import and export on a closed profile wait for its sync to finish.',
      'Includes Keel engine r4.',
    ],
  },
  {
    version: '0.2.0 trial 14', tag: 'trial14', date: '2026-12-01', earlier: true,
    notes: [
      'Profiles on a computer whose copy never downloaded re-link to the cloud and download.',
      'An empty copy never replaces cloud data.',
    ],
  },
  {
    version: '0.2.0 trial 13', tag: 'trial13', date: '2026-12-01', earlier: true,
    notes: [
      'Profiles open on any computer and keep their GPU identity.',
      'Accounts are kept separate on a shared computer.',
      'CPU and memory use for each open profile.',
    ],
  },
  {
    version: '0.2.0 trial 12', tag: 'trial12', date: '2026-12-01', earlier: true,
    notes: ['Fixes “VCRUNTIME140.dll was not found” on a fresh Windows installation.'],
  },
];

// Keel browser builds (Chromium 160.0.8180.0), newest first. Text from keel-dev docs/keel-log.md. "engine" builds
// ship inside PassKeel only; "browser" builds are Keel Browser releases (now from the Microsoft Store; no setup files or
// checksums on the site). Add an entry when STORE.keel changes in consts.ts.
export type KeelRelease = { version: string; tag: string; date: string; kind: 'browser' | 'engine'; notes: string[]; earlier?: boolean };

export const KEEL_RELEASES: KeelRelease[] = [
  {
    version: '160.0.8180.0', tag: 'keel-160.0.8180.0', date: '2026-12-04', kind: 'browser',
    notes: [
      'The first public release of Keel Browser for Windows (64-bit). It installs for your Windows account only and needs no administrator rights.',
      'Release build: Keel is now built with the same optimisations as Google Chrome’s own releases, so pages and scripts run faster than in earlier test builds.',
      'Keel’s name throughout: Settings, the About page, the “didn’t shut down correctly” message and other screens say Keel instead of Chromium.',
      'Fewer AI extras: the “AI innovations” section in Settings and the “AI Mode” button in the address bar are gone, and Keel no longer checks with Google whether AI Mode is available.',
      'Help in the menu, F1 and “Get help” in Settings open the Keel page on passkeel.com.',
      'Menus and pop-ups open on the same monitor as the window; no “unsupported command-line flag” bar at start-up; no false “Action required” next to the profile picture.',
      'Now in the Microsoft Store as Keel Browser: the Store installs it and keeps it up to date.',
    ],
  },
  {
    version: 'r4', tag: 'keel-r4', date: '2026-12-01', earlier: true, kind: 'engine',
    notes: [
      'Keel Engine only (inside PassKeel 0.2.0 trial 15 and later): a profile keeps its claimed GPU when it opens on a computer with different graphics hardware.',
    ],
  },
  {
    version: 'r3.1', tag: 'keel-r3.1', date: '2026-11-29', earlier: true, kind: 'browser',
    notes: [
      'With monitors in extended mode, menus, bubbles and pop-ups open on the right monitor again (12 of 12 placements in our three-monitor check, up from 2 of 12).',
      'The app menu’s profile row shows the profile’s name instead of “Your Chromium”.',
      'Windows installer for the Keel browser (per-user, no administrator rights).',
    ],
  },
  {
    version: 'r3', tag: 'keel-r3', date: '2026-11-29', earlier: true, kind: 'engine',
    notes: ['Keel Engine only: an opt-in lets PassKeel open a macOS profile on Windows.'],
  },
  {
    version: 'r2.1', tag: 'keel-r2.1', date: '2026-11-27', earlier: true, kind: 'browser',
    notes: [
      'No more “unsupported command-line flag” bar on every start.',
      'No more false “Action required” next to the profile icon caused by another vendor’s extension registry entry.',
    ],
  },
  {
    version: 'r2', tag: 'keel-r2', date: '2026-11-26', earlier: true, kind: 'browser',
    notes: [
      'First Windows installer: installs to your user folder, adds Start-menu shortcuts, and registers no default browser, services or updater. Uninstalling keeps your browsing data.',
    ],
  },
];
