import { SEARCH } from '../nav';
import { getCollection, render } from 'astro:content';

// Site search index: the hand-written entries in nav.ts, every docs page and its main sections, and every blog post.
// Docs entries replace a nav.ts entry with the same address.

/** Plain text of the first paragraph after a heading, for a short description. */
function firstParagraph(md: string): string {
  const para = md
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !/^(#|```|\||<|!\[|- |\d+\. |> )/.test(p));
  return (para || '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 160);
}

export async function GET() {
  const posts = await getCollection('blog');
  const docs = await getCollection('docs');
  const docEntries = [];
  for (const d of docs) {
    const href = `/docs/${d.id}`;
    docEntries.push({ title: d.data.title, href, desc: d.data.description, section: 'Docs', keywords: d.data.keywords });
    if (d.id === 'reference/api') continue; // one entry for the generated endpoint list is enough
    const { headings } = await render(d);
    const h2 = headings.filter((h) => h.depth === 2);
    const parts = (d.body || '').split(/^## .*$/m).slice(1);
    h2.forEach((h, i) => {
      docEntries.push({ title: `${d.data.nav ?? d.data.title}: ${h.text}`, href: `${href}#${h.slug}`, desc: firstParagraph(parts[i] || '') || d.data.description, section: 'Docs' });
    });
  }
  const docHrefs = new Set(docEntries.map((e) => e.href));
  const entries = [
    ...SEARCH.filter((e) => !docHrefs.has(e.href)),
    ...docEntries,
    ...posts.map((p) => ({ title: p.data.title, href: `/blog/${p.id}`, desc: p.data.description, section: 'Blog', keywords: p.data.tags.join(' ') })),
  ];
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json' } });
}
