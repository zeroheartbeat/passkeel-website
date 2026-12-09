// Content collections per locale (see src/content.config.ts). Always go through these helpers.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './config';
import { translatedRoutes } from './routes';

export type Post = CollectionEntry<'blog'> | CollectionEntry<'blogDe'> | CollectionEntry<'blogFr'> | CollectionEntry<'blogEs'>;
export type Doc = CollectionEntry<'docs'> | CollectionEntry<'docsDe'> | CollectionEntry<'docsFr'> | CollectionEntry<'docsEs'>;

const BLOG = { en: 'blog', de: 'blogDe', fr: 'blogFr', es: 'blogEs' } as const;
const DOCS = { en: 'docs', de: 'docsDe', fr: 'docsFr', es: 'docsEs' } as const;

/** The blog posts written in `locale` (English: only English posts). */
export const getPosts = async (locale: Locale): Promise<Post[]> =>
  locale !== 'en' && !hasAny(locale, '/blog/') ? [] : ((await getCollection(BLOG[locale])) as Post[]);
/** The docs pages written in `locale` (English: only English pages). */
export const getDocs = async (locale: Locale): Promise<Doc[]> =>
  locale !== 'en' && !hasAny(locale, '/docs/') ? [] : ((await getCollection(DOCS[locale])) as Doc[]);

// Skips Astro's "collection is empty" warning for a language with no translated posts or docs yet.
const hasAny = (locale: Locale, prefix: string) => [...translatedRoutes()[locale]].some((r) => r.startsWith(prefix));
