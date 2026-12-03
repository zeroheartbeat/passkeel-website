import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().default('The PassKeel team'),
    tags: z.array(z.string()).default([]),
  }),
});

// Documentation pages. The id (and URL under /docs/) is the `slug` in each file's front matter; the sidebar order
// and grouping live in src/lib/docs-nav.ts.
const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Short label for the sidebar when the title is long.
    nav: z.string().optional(),
    // Extra words for site search.
    keywords: z.string().optional(),
  }),
});

export const collections = { blog, docs };
