// i18n helpers for pages and components. Typical use in an .astro file:
//
//   import { useI18n } from '../i18n';
//   const { locale, t, lp } = useI18n(Astro);
//   <a href={lp('/pricing')}>{t('header.pricing')}</a>
//
// t(key, vars)   a shared UI string (src/i18n/<locale>.ts) for the current page's locale, {vars} filled in.
// lp(path)       the path in the current locale when that page is translated, else the English path.
// See README.md in this folder for the whole recipe.
import { LOCALES, DEFAULT_LOCALE, PREFIXED_LOCALES, LOCALE_INFO, isLocale, type Locale } from './config';
import en, { type UiKey, type Dict } from './en';
import de from './de';
import fr from './fr';
import es from './es';
import { translatedRoutes } from './routes';

export { LOCALES, DEFAULT_LOCALE, PREFIXED_LOCALES, LOCALE_INFO, isLocale };
export type { Locale, UiKey, Dict };

const DICTS: Record<Locale, Dict> = { en, de, fr, es };

/** The site's base path ('' in production; '/passkeel-website' on the GitHub Pages preview). */
export const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

/** A shared UI string. Falls back to English (and then to the key) so a missing string never breaks a build. */
export function t(locale: Locale, key: UiKey, vars?: Record<string, string | number>): string {
  let s: string = DICTS[locale]?.[key] ?? en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** Path without the site base. */
export const stripBase = (pathname: string) => (BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname);

/** The locale of a URL path (/de/... -> 'de'; anything else -> 'en'). */
export function localeFromPath(pathname: string): Locale {
  const seg = stripBase(pathname).split('/')[1];
  return isLocale(seg) && seg !== DEFAULT_LOCALE ? seg : DEFAULT_LOCALE;
}

/** The English path a (possibly localised) path corresponds to: '/de/pricing/' -> '/pricing'; '/de/' -> '/'. */
export function englishPath(pathname: string): string {
  let p = stripBase(pathname);
  const l = localeFromPath(p);
  if (l !== DEFAULT_LOCALE) p = p.slice(l.length + 1) || '/';
  p = p.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  return p.length > 1 ? p.replace(/\/+$/, '') : '/';
}

/** Does the page at this English path exist in `locale`? (Always true for English.) */
export function hasTranslation(enPath: string, locale: Locale): boolean {
  if (locale === DEFAULT_LOCALE) return true;
  return translatedRoutes()[locale].has(englishPath(enPath));
}

/** Prefix an English path for a locale WITHOUT checking that it exists. Prefer localizePath. */
export function prefixPath(enPath: string, locale: Locale): string {
  const p = englishPath(enPath);
  if (locale === DEFAULT_LOCALE) return p;
  return p === '/' ? `/${locale}/` : `/${locale}${p}`;
}

/**
 * The link to use on a `locale` page for an internal target: the translated page when it exists, otherwise the
 * English page. Keeps ?query and #hash; leaves external links, mailto:, #anchors and non-page files alone.
 */
export function localizePath(href: string, locale: Locale): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const m = href.match(/^([^?#]*)(.*)$/)!;
  const [, path, rest] = m;
  if (locale === DEFAULT_LOCALE) return href;
  if (/\.[a-z0-9]+$/i.test(path) && !/\.html$/.test(path)) return href; // a file (/og.png, /sitemap-index.xml)
  const en = englishPath(path);
  return (hasTranslation(en, locale) ? prefixPath(en, locale) : en) + rest;
}

/** Every locale the page at this English path exists in, with its root-relative URL (no base). */
export function alternates(enPath: string): { locale: Locale; path: string }[] {
  return LOCALES.filter((l) => hasTranslation(enPath, l)).map((l) => ({ locale: l, path: prefixPath(enPath, l) }));
}

/** Dates in the locale's style: 'long' = 4 December 2026 / 4. Dezember 2026 / 4 décembre 2026. */
export function formatDate(locale: Locale, d: Date | string, style: 'long' | 'short' = 'long'): string {
  const date = typeof d === 'string' ? new Date(d.length === 10 ? `${d}T12:00:00Z` : d) : d;
  return date.toLocaleDateString(LOCALE_INFO[locale].intl, { day: 'numeric', month: style, year: 'numeric', timeZone: 'UTC' });
}

/** Numbers in the locale's style (1,000 / 1.000 / 1 000). */
export const formatNumber = (locale: Locale, n: number) => new Intl.NumberFormat(LOCALE_INFO[locale].intl).format(n);

/** The Microsoft Store link for a product page in a locale (?hl=de-de / fr-fr / es-es; English keeps the plain URL). */
export function storeUrl(url: string, locale: Locale): string {
  const hl = LOCALE_INFO[locale].storeHl;
  return hl ? `${url}${url.includes('?') ? '&' : '?'}hl=${hl}` : url;
}

/**
 * A page's strings for a locale, from an eager import.meta.glob of its strings folder
 * (src/i18n/pages/<page>/<locale>.ts). A language whose file does not exist yet falls back to English, so the
 * German and French files can be added independently (the page itself only exists in a language once its
 * src/pages/<locale>/... wrapper exists).
 *
 *   const s = pageStrings<HomeStrings>(import.meta.glob('../i18n/pages/home/*.ts', { eager: true }), locale);
 */
export function pageStrings<T>(modules: Record<string, unknown>, locale: Locale): T {
  const pick = (l: Locale) => (Object.entries(modules).find(([path]) => path.endsWith(`/${l}.ts`))?.[1] as { default?: T } | undefined)?.default;
  const s = pick(locale) ?? pick(DEFAULT_LOCALE);
  if (!s) throw new Error(`pageStrings: no ${locale}.ts or en.ts among ${Object.keys(modules).join(', ')}`);
  return s;
}

/** Everything a page or component needs, bound to the locale of the page being rendered. */
export function useI18n(astro: { url: URL }) {
  const locale = localeFromPath(astro.url.pathname);
  return {
    locale,
    info: LOCALE_INFO[locale],
    enPath: englishPath(astro.url.pathname),
    t: (key: UiKey, vars?: Record<string, string | number>) => t(locale, key, vars),
    lp: (href: string) => localizePath(href, locale),
    date: (d: Date | string, style: 'long' | 'short' = 'long') => formatDate(locale, d, style),
  };
}
