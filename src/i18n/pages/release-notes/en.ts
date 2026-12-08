// Release notes page strings, English (the original). Markup: src/views/ReleaseNotes.astro. de.ts / fr.ts have the
// same shape (type ReleaseNotesStrings).
//
// notes: the release notes themselves by release tag (src/releases.ts `tag`). English reads them straight from
// src/releases.ts, so it stays empty here. Keys: noteKey(tag) below. A translation lists the tags it has translated; a release missing from
// it (for example a new one added to src/releases.ts later) is shown in English with `untranslated` under it.

const releaseNotes = {
  meta: {
    title: 'Release notes',
    description: 'What changed in each PassKeel and Keel browser build.',
  },
  hero: {
    eyebrow: 'Learn',
    title: 'Release <span class="grad">notes</span>',
    crumb: 'Release notes',
    lead: 'PassKeel {latest} and Keel {keel} are the latest releases. Both come from the Microsoft Store, which installs updates for you once they are live there (PassKeel {store} and Keel {keel} today).',
  },
  tablist: 'Product',
  latest: 'Latest',
  earlier: 'Earlier test builds',
  earlierCount: '{n} builds before the first public release',
  keelIntro: 'Browser builds are releases of Keel Browser, which comes from the Microsoft Store. Engine builds ship inside PassKeel only. All are Chromium 160.0.8180.0.',
  kindBrowser: 'Browser',
  kindEngine: 'Engine (in PassKeel)',
  /** Replaces the word "trial" in test-build versions ("0.2.0 trial 18"); English keeps the version as it is. */
  buildLabel: 'trial',
  /** Shown under a release whose notes are not translated yet (never on English pages). */
  untranslated: '',
  notes: {} as Record<string, string[]>,
};

/** The key of a release in `notes`: its tag, with test builds ("trial18") written "test-18" (translation files avoid that word). */
export const noteKey = (tag: string) => tag.replace(/^trial/, 'test-');

export type ReleaseNotesStrings = typeof releaseNotes;
export default releaseNotes;
