// Release notes, newest first. Text from the published PassKeel builds (github.com/zeroheartbeat/passkeel-downloads).
// Add an entry here when you bump INSTALLER in consts.ts.
export type Release = { version: string; tag: string; date: string; notes: string[]; sha256?: string };

export const RELEASES: Release[] = [
  {
    version: '0.2.0 trial 18', tag: 'trial18', date: '2026-12-03',
    notes: [
      'An anonymous install ping when PassKeel starts: a random install ID, the app version and the Windows version. Turn it off in Settings › Privacy or with PASSKEEL_NO_TELEMETRY=1.',
      'Includes everything below.',
    ],
    sha256: 'a3314f6395edac581b6290ca311f4dfd132778b59c2c3fce1f3aa1dae63362da',
  },
  {
    version: '0.2.0 trial 17', tag: 'trial17', date: '2026-12-03',
    notes: [
      'Share… and Transfer… from the profile list and the profile panel, also for several profiles at once.',
      'Plain-language sharing errors.',
    ],
    sha256: '2e7e4e577c0bd19a0ea3e6adcd9451793856d09e459435881c24208ec910504b',
  },
  {
    version: '0.2.0 trial 16', tag: 'trial16', date: '2026-12-03',
    notes: [
      'Proxies have names and can be edited.',
      'The location database downloads itself, so profiles match their proxy’s time zone and language from the first check.',
      'Includes trial 15’s fixes and Keel engine r4.',
    ],
    sha256: 'bbf784811875a6ba6429f39b7bae7b4fe345b2d3438a35b3525a4738e5dfe875',
  },
  {
    version: '0.2.0 trial 15', tag: 'trial15', date: '2026-12-02',
    notes: [
      'A profile open on another of your computers closes there at once when you ask for it, after it is saved and uploaded.',
      'Cookie import and export on a closed profile wait for its sync to finish.',
      'Includes Keel engine r4.',
    ],
    sha256: '14afd8d21faa5b46abb705c685a5c70dbbeb2a3e59b178e406c7dd4fc2c3ca44',
  },
  {
    version: '0.2.0 trial 14', tag: 'trial14', date: '2026-12-01',
    notes: [
      'Profiles on a computer whose copy never downloaded re-link to the cloud and download.',
      'An empty copy never replaces cloud data.',
    ],
    sha256: 'bd5693cbf59559119896931706b8567de8923d94e40c4674606efba0a2c8e933',
  },
  {
    version: '0.2.0 trial 13', tag: 'trial13', date: '2026-12-01',
    notes: [
      'Profiles open on any computer and keep their GPU identity.',
      'Accounts are kept separate on a shared computer.',
      'CPU and memory use for each open profile.',
    ],
    sha256: 'f14cf6e6fb1fa0be39ff37a2b41e841dc01687baab20919b9b34370047634057',
  },
  {
    version: '0.2.0 trial 12', tag: 'trial12', date: '2026-12-01',
    notes: ['Fixes “VCRUNTIME140.dll was not found” on a fresh Windows installation.'],
    sha256: '45dd60dc0877255dd3c14db5b12b9e785ca3376b9a4b044fd90264d4d424a404',
  },
];
