// RSS 2.0 feed of the blog in one language (hand-written to avoid an extra dependency).
// English: /blog/rss.xml (English posts only). Others: /<locale>/blog/rss.xml.
import { byNewest } from './blog';
import { getPosts } from '../i18n/content';
import { t, prefixPath, LOCALE_INFO, type Locale } from '../i18n';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function rssResponse(locale: Locale, site: URL) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const abs = (p: string) => new URL(base + p, site).toString();
  const blog = prefixPath('/blog', locale);
  const posts = (await getPosts(locale)).sort(byNewest);
  const items = posts
    .map((p) => `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${abs(`${blog}/${p.id}`)}</link>
      <guid isPermaLink="true">${abs(`${blog}/${p.id}`)}</guid>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      <dc:creator>${esc(p.data.author === 'The PassKeel team' ? t(locale, 'blog.author') : p.data.author)}</dc:creator>
      <description>${esc(p.data.description)}</description>
${p.data.tags.map((tag) => `      <category>${esc(tag)}</category>`).join('\n')}
    </item>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(t(locale, 'blog.feedTitle'))}</title>
    <link>${abs(blog)}</link>
    <atom:link href="${abs(`${blog}/rss.xml`)}" rel="self" type="application/rss+xml" />
    <description>${esc(t(locale, 'blog.lead'))}</description>
    <language>${LOCALE_INFO[locale].lang}</language>
    ${posts[0] ? `<lastBuildDate>${posts[0].data.date.toUTCString()}</lastBuildDate>` : ''}
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
