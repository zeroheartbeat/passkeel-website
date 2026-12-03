import { SEARCH } from '../nav';
import { getCollection } from 'astro:content';

export async function GET() {
  const posts = await getCollection('blog');
  const entries = [
    ...SEARCH,
    ...posts.map((p) => ({ title: p.data.title, href: `/blog/${p.id}`, desc: p.data.description, section: 'Blog' })),
  ];
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json' } });
}
