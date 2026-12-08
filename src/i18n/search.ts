// Site search index for one language: the hand-written entries in nav.ts, every docs page and its main
// sections, and every blog post. Docs entries replace a nav.ts entry with the same address.
// English: /search-index.json (English pages only). Other languages: /<locale>/search-index.json, with the pages
// translated into that language and, for the rest, the English page (so nothing becomes unfindable).
import { render } from 'astro:content';
import { getNav } from '../nav';
import { getDocs, getPosts, type Doc } from './content';
import { t, prefixPath, DEFAULT_LOCALE, type Locale } from './index';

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

async function docEntries(docs: Doc[], locale: Locale, section: string) {
  const out = [];
  for (const d of docs) {
    const href = prefixPath(`/docs/${d.id}`, locale);
    out.push({ title: d.data.title, href, desc: d.data.description, section, keywords: d.data.keywords });
    if (d.id === 'reference/api') continue; // one entry for the generated endpoint list is enough
    const { headings } = await render(d);
    const h2 = headings.filter((h) => h.depth === 2);
    const parts = (d.body || '').split(/^## .*$/m).slice(1);
    h2.forEach((h, i) => {
      out.push({ title: `${d.data.nav ?? d.data.title}: ${h.text}`, href: `${href}#${h.slug}`, desc: firstParagraph(parts[i] || '') || d.data.description, section });
    });
  }
  return out;
}

export async function buildSearchIndex(locale: Locale) {
  const { SEARCH } = getNav(locale);
  const enDocs = await getDocs(DEFAULT_LOCALE);
  const enPosts = await getPosts(DEFAULT_LOCALE);
  const section = { docs: t(locale, 'sx.section.docs'), blog: t(locale, 'sx.section.blog') };
  let docs, posts;
  if (locale === DEFAULT_LOCALE) {
    docs = await docEntries(enDocs, 'en', section.docs);
    posts = enPosts.map((p) => ({ title: p.data.title, href: `/blog/${p.id}`, desc: p.data.description, section: section.blog, keywords: p.data.tags.join(' ') }));
  } else {
    const lDocs = await getDocs(locale);
    const have = new Set(lDocs.map((d) => d.id));
    docs = [...(await docEntries(lDocs, locale, section.docs)), ...(await docEntries(enDocs.filter((d) => !have.has(d.id)), 'en', section.docs))];
    const lPosts = await getPosts(locale);
    const havePost = new Set(lPosts.map((p) => p.id));
    posts = [
      ...lPosts.map((p) => ({ title: p.data.title, href: prefixPath(`/blog/${p.id}`, locale), desc: p.data.description, section: section.blog, keywords: p.data.tags.join(' ') })),
      ...enPosts.filter((p) => !havePost.has(p.id)).map((p) => ({ title: p.data.title, href: `/blog/${p.id}`, desc: p.data.description, section: section.blog, keywords: p.data.tags.join(' ') })),
    ];
  }
  const docHrefs = new Set(docs.map((e) => e.href));
  return [...SEARCH.filter((e) => !docHrefs.has(e.href)), ...docs, ...posts];
}

export const searchResponse = async (locale: Locale) =>
  new Response(JSON.stringify(await buildSearchIndex(locale)), { headers: { 'Content-Type': 'application/json' } });
