import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Translations live in locale subfolders with the SAME file name / path (and docs `slug`) as the English
// original: src/content/blog/de/<slug>.md, src/content/docs/de/<path>.md, likewise fr. Each language is its own
// collection (blog, blogDe, blogFr, docs, docsDe, docsFr), so ids never collide and the English collections
// only ever hold English. Use getPosts(locale) / getDocs(locale) from src/i18n/content.ts rather than naming
// a collection. See src/i18n/README.md.

const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  author: z.string().default('The PassKeel team'),
  tags: z.array(z.string()).default([]),
});

// Documentation pages. The id (and URL under /docs/) is the `slug` in each file's front matter; the sidebar order
// and grouping live in src/lib/docs-nav.ts.
const docsSchema = z.object({
  title: z.string(),
  description: z.string(),
  // Short label for the sidebar when the title is long.
  nav: z.string().optional(),
  // Extra words for site search.
  keywords: z.string().optional(),
});

// English: everything outside the locale folders.
const blog = defineCollection({ loader: glob({ pattern: ['**/*.md', '!de/**', '!fr/**'], base: './src/content/blog' }), schema: blogSchema });
const docs = defineCollection({ loader: glob({ pattern: ['**/*.md', '!de/**', '!fr/**'], base: './src/content/docs' }), schema: docsSchema });

const blogDe = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/blog/de' }), schema: blogSchema });
const blogFr = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/blog/fr' }), schema: blogSchema });
const docsDe = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/docs/de' }), schema: docsSchema });
const docsFr = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/docs/fr' }), schema: docsSchema });

export const collections = { blog, docs, blogDe, blogFr, docsDe, docsFr };
