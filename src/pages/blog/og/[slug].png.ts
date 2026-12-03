// A 1200x630 Open Graph image per blog post (title on the brand background), rendered with sharp at build time.
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { fmtDate } from '../../../lib/blog';

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((p) => ({ params: { slug: p.id }, props: { title: p.data.title, date: p.data.date, tags: p.data.tags } }));
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Greedy word wrap by an estimated character width. */
function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const w of text.split(/\s+/)) {
    if ((line + ' ' + w).trim().length > max && line) { lines.push(line); line = w; } else line = (line + ' ' + w).trim();
  }
  if (line) lines.push(line);
  return lines;
}

export async function GET({ props }: { props: { title: string; date: Date; tags: string[] } }) {
  let size = 64, lines = wrap(props.title, 30);
  if (lines.length > 4) { size = 52; lines = wrap(props.title, 38); }
  const lh = Math.round(size * 1.18);
  const top = 250 - ((lines.length - 1) * lh) / 2;
  const text = lines.map((l, i) => `<text x="80" y="${top + i * lh}" font-size="${size}" font-weight="700" fill="#ffffff">${esc(l)}</text>`).join('');
  const meta = esc(`${fmtDate(props.date)}${props.tags.length ? '  ·  ' + props.tags.slice(0, 3).join(', ') : ''}`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1080" cy="90" r="220" fill="#155dfc" opacity=".25"/>
  <g font-family="Segoe UI, DejaVu Sans, Liberation Sans, Arial, sans-serif">
    <text x="80" y="110" font-size="30" font-weight="700" fill="#93c5fd" letter-spacing="2">PASSKEEL BLOG</text>
    ${text}
    <text x="80" y="560" font-size="26" fill="#cbd5e1">${meta}</text>
    <text x="1120" y="560" font-size="26" font-weight="700" fill="#ffffff" text-anchor="end">passkeel.com</text>
  </g>
</svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
