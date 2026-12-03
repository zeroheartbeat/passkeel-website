// Checks every internal link and asset in dist/ (run after `npm run build`): the target page or file must
// exist, and a #fragment must match an id on that page. Exits 1 on any broken link.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.html')) files.push(p);
  }
})(DIST);

const idsCache = new Map();
function ids(file) {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
}
function resolve(path) {
  const clean = decodeURIComponent(path.replace(/\/$/, ''));
  const cands = [join(DIST, clean, 'index.html'), join(DIST, clean + '.html'), join(DIST, clean)];
  return cands.find((c) => existsSync(c) && statSync(c).isFile());
}

let broken = 0, checked = 0;
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const pagePath = '/' + relative(DIST, file).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    let url = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url) || url.startsWith('//') || url.includes('${')) continue;
    if (url.startsWith('#')) url = pagePath + url;
    const [pathQ, frag] = url.split('#');
    const path = pathQ.split('?')[0];
    checked++;
    const target = resolve(path || '/');
    if (!target) { console.log(`BROKEN ${pagePath} -> ${url}`); broken++; continue; }
    if (frag && target.endsWith('.html') && !ids(target).has(frag)) { console.log(`BAD FRAGMENT ${pagePath} -> ${url}`); broken++; }
  }
}
// The site-search index must point at real pages too.
for (const e of JSON.parse(readFileSync(join(DIST, 'search-index.json'), 'utf8'))) {
  checked++;
  const [path, frag] = e.href.split('#');
  const t = resolve(path || '/');
  if (!t || (frag && !ids(t).has(frag))) { console.log(`BROKEN search-index -> ${e.href}`); broken++; }
}
console.log(`${files.length} pages, ${checked} internal links checked, ${broken} broken`);
process.exit(broken ? 1 : 0);
