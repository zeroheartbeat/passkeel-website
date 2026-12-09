# Languages on passkeel.com

English is the default and keeps its addresses (`/`, `/pricing`, `/docs/...`). German lives under `/de/...`,
French under `/fr/...`, Spanish under `/es/...`. **A page exists in a language only once it has been translated**:
there are no English fallback pages under `/de`, `/fr` or `/es`. Links on a German page go to the German page when it exists and to the English
page otherwise; that happens automatically.

## How it works (one minute)

| Piece | File | What it does |
|---|---|---|
| Languages | `src/i18n/config.ts` | `LOCALES`, `<html lang>`, `og:locale`, date locale, Store `?hl=`, Store badge per language |
| Which page exists where | `src/i18n/routes.ts` | Computed from the files (see below). The only source of truth: switcher, hreflang, sitemap, links and search all read it |
| UI strings (shared chrome) | `src/i18n/en.ts`, `de.ts`, `fr.ts`, `es.ts` | Header, menus, footer, search, consent notice, 404, blog/docs frames, buttons. Flat keys; `de.ts`/`fr.ts`/`es.ts` must have every key of `en.ts` |
| Helpers | `src/i18n/index.ts` | `useI18n(Astro)` → `{ locale, t, lp, date, enPath }`; `localizePath`, `alternates`, `formatDate`, `storeUrl`, `pageStrings` |
| Page strings | `src/i18n/pages/<page>/<locale>.ts` | The words of one page; one file per language so agents never edit the same file |
| Page markup | `src/views/<Page>.astro` | Written once, used by `/`, `/de/`, `/fr/`, `/es/` |
| Screenshot alt text | `src/i18n/shots/<locale>.ts` | Translated `alt` by `SHOTS` key; `shotsFor(locale)` |
| Docs and blog | `src/content/{docs,blog}/<locale>/` | Same file name / path / `slug` as the English original |
| Glossary | `src/i18n/GLOSSARY.md` | Agreed terms, tone, banned words. **Read it before translating.** |

A route is "registered" as translated simply by its file existing:

- `src/pages/<locale>/**.astro|.md` (not `[param]` files) → `/<locale>/<same path>`
- `src/content/docs/<locale>/<path>.md` → `/<locale>/docs/<slug>`
- `src/content/blog/<locale>/<slug>.md` → `/<locale>/blog/<slug>`; `/<locale>/blog` and `/<locale>/blog/rss.xml`
  appear as soon as the language has one post.

The path must be the English page's path. The build stops if a translated doc or post has no English original or a
slug that does not match its path; `npm run check:links` fails if a `/de`, `/fr` or `/es` page has no English page.

## Recipe A: translate a page (e.g. `/pricing`)

One agent does steps 1-2 (the refactor, English only); then each language is independent (steps 3-4).

1. **Move the markup into a view, once.** Create `src/views/Pricing.astro` with the content of
   `src/pages/pricing.astro`, and make the English page a thin wrapper:
   ```astro
   ---
   import Pricing from '../views/Pricing.astro';
   ---
   <Pricing />
   ```
   In the view:
   ```astro
   ---
   import { useI18n, pageStrings } from '../i18n';
   import { shotsFor } from '../i18n/shots';
   import type { PricingStrings } from '../i18n/pages/pricing/en';
   const { locale, t, lp, date } = useI18n(Astro);
   const s = pageStrings<PricingStrings>(import.meta.glob('../i18n/pages/pricing/*.ts', { eager: true }), locale);
   const SHOTS = shotsFor(locale);
   ---
   ```
   - every user-visible string → `s.<key>` (use `set:html` where the string carries HTML such as `<span class="grad">`);
   - every internal `href="/x"` → `href={lp('/x')}` (also hrefs passed to components: `FeatureCard`, `Split`,
     `ShotCard`, `PageHero` crumbs);
   - links inside strings: write `href="{pricing}"` in the string and fill it in the view with `lp('/pricing')`
     (see `fill()` in `src/views/Home.astro`);
   - dates: `date(d)` / `date(d, 'short')`; numbers that are computed: `formatNumber(locale, n)`;
   - `SHOTS.x` → the `SHOTS` from `shotsFor(locale)`.
   Shared components (`DownloadButton`, `WingetCommand`, `CtaBand`, `PageHero`, `FeatureCard` "Learn more", ...)
   already pick the page's language by themselves.
2. **English strings:** `src/i18n/pages/pricing/en.ts` with `export default` the strings and
   `export type PricingStrings = typeof <object>`. Copy the English words exactly.
   **Check that English did not change:** build before and after and compare `dist/pricing/index.html`
   (only whitespace may differ). Commit this step on its own.
3. **Translate:** `src/i18n/pages/pricing/de.ts`:
   ```ts
   import type { PricingStrings } from './en';
   const pricing: PricingStrings = { /* same shape, German */ };
   export default pricing;
   ```
   Add the `alt` text of any screenshot the page uses to `src/i18n/shots/de.ts`.
4. **Register the route:** `src/pages/de/pricing.astro` (path mirrors the English page):
   ```astro
   ---
   import Pricing from '../../views/Pricing.astro';
   ---
   <Pricing />
   ```
   For a page that passes props to `BaseLayout` (e.g. `quiet` on `/fingerprint-check`), keep doing it in the view;
   analytics exclusions (account, manage, thanks, admin) already apply under `/de` and `/fr`.

Legal pages (`privacy`, `terms`, `cookies`, `aup`, `telemetry`) are Markdown with `layout: ../layouts/LegalLayout.astro`.
Translate them as `src/pages/de/privacy.md` with `layout: ../../layouts/LegalLayout.astro`; the layout adds the
"English version is binding" notice (`src/components/TranslationNotice.astro`) automatically. Links in the Markdown
are localised automatically (see below).

## Recipe B: translate a docs page

1. Copy `src/content/docs/<path>.md` to `src/content/docs/de/<path>.md` (same path, e.g.
   `src/content/docs/de/sync/versions.md`; `index.md` stays `index.md`).
2. Keep `slug:` **exactly** as in English. Translate `title`, `description`, `nav`, `keywords` (add German search
   words; keeping the English ones helps) and the body.
3. Links like `[versions](/docs/sync/versions)` are rewritten to `/de/docs/...` automatically when that page is
   translated (remark plugin `remarkLocaleLinks` in `src/i18n/routes.ts`), so keep English paths in the Markdown.
4. Note boxes (`<div class="pk-note pk-tip">`) get their label ("Tipp.") from `docs.note*` in the dictionary.
5. The sidebar (`src/lib/docs-nav.ts`) needs no change: translated pages show in German, others link to English
   with a small "EN" mark. Section headings are `docsNav.*` keys.
6. The docs landing page (`/de/docs`) is a page: follow Recipe A for `src/pages/docs/index.astro`.

## Recipe C: translate a blog post

1. Copy `src/content/blog/<slug>.md` to `src/content/blog/de/<slug>.md` (same file name).
2. Translate `title`, `description` and the body. Keep `date`. Tags may stay English (they are labels) or be
   translated. Omit `author` (shown as "Das PassKeel-Team") unless the English post names a person.
3. That is all: `/de/blog/<slug>`, `/de/blog`, `/de/blog/rss.xml`, hreflang, sitemap and search follow.
4. **Translated posts are never cross-posted** to dev.to/Hashnode: `.github/workflows/crosspost.yml` ignores
   `src/content/blog/de/**`, `fr/**` and `es/**`, and `scripts/crosspost.mjs` only reads `*.md` directly in
   `src/content/blog` (check with `node scripts/crosspost.mjs --all --list`). Never move a translation to the
   top-level blog folder.

## Adding a UI string

Add the key to `en.ts`, `de.ts`, `fr.ts` and `es.ts` (the type makes a missing key a type error; `npm run check:i18n`
reports it too). Use it with `t('key')` from `useI18n(Astro)`. In a client `<script>`, pass the text through a
`data-` attribute (see `WingetCommand.astro` / `DownloadScript.astro`).

## Before you push

```
npm run build && npm run check:links && npm run check:i18n
PK_E2E_PORT=4381 npx playwright test        # 4329 may be taken by a stale preview; use 4380-4389
```
`e2e/i18n.spec.mjs` covers lang, hreflang, the switcher, the consent notice, badges and search. Do not change English
URLs or English text beyond wiring.

## Notes

- **No redirects by browser language.** `LangSuggest.astro` shows a one-time bar ("Diese Seite gibt es auch auf
  Deutsch.") when the browser's first language is de/fr/es and this page exists in it; dismissal is kept in
  localStorage (`pk_lang_suggest`).
- **404:** GitHub Pages serves the one `404.html`; it switches its message to German/French/Spanish under `/de/`, `/fr/` and `/es/`.
- **Store badges:** Microsoft's own artwork per language (`public/badges/microsoft-store-badge-{dark,light}-{de,fr,es}.svg`,
  unaltered from `https://get.microsoft.com/images/de%20dark.svg`, `fr%20dark.svg`, `es%20dark.svg` etc.; there is no
  `es-es` artwork). German is wider (183×44); the
  `DownloadButton` size accounts for it.
- **Stale links in dev:** rendered Markdown is cached in `node_modules/.astro`; delete it if a link in a translated
  doc still points at English after its target was translated.
- **Adding a language** (Spanish was added this way): add it to `LOCALES`/`LOCALE_INFO` in `config.ts` (name, lang,
  og:locale, Intl locale, Store `hl`, badge); add `<code>.ts` next to `de.ts` and import it in `index.ts` (`DICTS`);
  add `shots/<code>.ts` and register it in `shots.ts`; add the `blog<Code>`/`docs<Code>` collections in
  `src/content.config.ts` and `src/i18n/content.ts`, the `!<code>/**` exclusions in `src/content.config.ts` and
  `.github/workflows/crosspost.yml`; `LOCALES` in `scripts/check-i18n.mjs` and `LOCALE_DIRS` in
  `scripts/check-links.mjs`; the banned words and a section in `GLOSSARY.md`; the e2e lists in `e2e/i18n.spec.mjs`.
  Everything else (Astro i18n, sitemap, hreflang, switcher, suggestion bar, 404, search index, RSS, `[locale]`
  routes) reads `LOCALES`/`PREFIXED_LOCALES` and needs no change.
