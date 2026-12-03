// RSS 2.0 feed of the blog at /blog/rss.xml (hand-written to avoid an extra dependency).
import { getCollection } from 'astro:content';
import { byNewest } from '../../lib/blog';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET({ site }: { site: URL }) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const abs = (p: string) => new URL(base + p, site).toString();
  const posts = (await getCollection('blog')).sort(byNewest);
  const items = posts
    .map((p) => `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${abs(`/blog/${p.id}`)}</link>
      <guid isPermaLink="true">${abs(`/blog/${p.id}`)}</guid>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      <dc:creator>${esc(p.data.author)}</dc:creator>
      <description>${esc(p.data.description)}</description>
${p.data.tags.map((t) => `      <category>${esc(t)}</category>`).join('\n')}
    </item>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>PassKeel blog</title>
    <link>${abs('/blog')}</link>
    <atom:link href="${abs('/blog/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>Product news, guides and explainers from the PassKeel team.</description>
    <language>en</language>
    ${posts[0] ? `<lastBuildDate>${posts[0].data.date.toUTCString()}</lastBuildDate>` : ''}
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
