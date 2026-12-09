// Locales of passkeel.com. English is the default and lives at the unprefixed addresses (/, /pricing, ...);
// German, French and Spanish live under /de/..., /fr/... and /es/.... astro.config.mjs imports LOCALES from here, so add a
// language in this one place (plus its dictionary, src/i18n/<code>.ts). See src/i18n/README.md.

export const LOCALES = ['en', 'de', 'fr', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
/** The locales that have a URL prefix (every locale but the default). */
export const PREFIXED_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE) as Exclude<Locale, 'en'>[];

export const isLocale = (s: string | undefined): s is Locale => !!s && (LOCALES as readonly string[]).includes(s);

type LocaleInfo = {
  /** The language's own name, for the switcher. */
  name: string;
  /** <html lang> and hreflang. */
  lang: string;
  /** og:locale. */
  ogLocale: string;
  /** Intl locale for dates and numbers. */
  intl: string;
  /** Microsoft Store page language (?hl=); empty = no parameter (English pages keep the plain Store URL). */
  storeHl: string;
  /**
   * Microsoft's official Store badge for this language: unaltered files in public/badges, downloaded from
   * https://get.microsoft.com/images/<code>%20dark.svg and %20light.svg (en: en-us, de: de, fr: fr, es: es).
   * `alt` repeats the words printed on the artwork; `width` is the artwork's width at its 44px height.
   */
  badge: { dark: string; light: string; alt: string; width: number };
};

export const LOCALE_INFO: Record<Locale, LocaleInfo> = {
  en: {
    name: 'English', lang: 'en', ogLocale: 'en_US', intl: 'en-GB', storeHl: '',
    badge: { dark: '/badges/microsoft-store-badge-dark.svg', light: '/badges/microsoft-store-badge-light.svg', alt: 'Download from the Microsoft Store', width: 161 },
  },
  de: {
    name: 'Deutsch', lang: 'de', ogLocale: 'de_DE', intl: 'de-DE', storeHl: 'de-de',
    badge: { dark: '/badges/microsoft-store-badge-dark-de.svg', light: '/badges/microsoft-store-badge-light-de.svg', alt: 'Vom Microsoft Store herunterladen', width: 183 },
  },
  fr: {
    name: 'Français', lang: 'fr', ogLocale: 'fr_FR', intl: 'fr-FR', storeHl: 'fr-fr',
    badge: { dark: '/badges/microsoft-store-badge-dark-fr.svg', light: '/badges/microsoft-store-badge-light-fr.svg', alt: 'Télécharger à partir de Microsoft Store', width: 161 },
  },
  es: {
    name: 'Español', lang: 'es', ogLocale: 'es_ES', intl: 'es-ES', storeHl: 'es-es',
    badge: { dark: '/badges/microsoft-store-badge-dark-es.svg', light: '/badges/microsoft-store-badge-light-es.svg', alt: 'Descargar desde Microsoft Store', width: 161 },
  },
};
