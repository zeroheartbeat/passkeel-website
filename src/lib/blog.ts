// Small helpers shared by the blog pages, the RSS feed and the Open Graph images.
import type { CollectionEntry } from 'astro:content';

/** Minutes to read at about 220 words a minute (code blocks count too; at least 1). */
export function readingMinutes(body = ''): number {
  const words = body.replace(/```[\s\S]*?```/g, (m) => m.split(/\s+/).slice(0, 40).join(' ')).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const fmtDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const byNewest = (a: CollectionEntry<'blog'>, b: CollectionEntry<'blog'>) => b.data.date.getTime() - a.data.date.getTime();
