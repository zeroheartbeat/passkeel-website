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

// Browsers match a percent-encoded #fragment (e.g. a French or German heading id) against the decoded id.
const decodeFrag = (f) => { try { return decodeURIComponent(f); } catch { return f; } };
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
    if (frag && target.endsWith('.html') && !ids(target).has(decodeFrag(frag))) { console.log(`BAD FRAGMENT ${pagePath} -> ${url}`); broken++; }
  }
}
// The site-search indexes (English, and one per other language) must point at real pages too.
const LOCALE_DIRS = ['de', 'fr', 'es']; // src/i18n/config.ts PREFIXED_LOCALES
for (const idx of ['search-index.json', ...LOCALE_DIRS.map((l) => `${l}/search-index.json`)]) {
  if (!existsSync(join(DIST, idx))) { console.log(`MISSING ${idx}`); broken++; continue; }
  for (const e of JSON.parse(readFileSync(join(DIST, idx), 'utf8'))) {
    checked++;
    const [path, frag] = e.href.split('#');
    const t = resolve(path || '/');
    if (!t || (frag && !ids(t).has(decodeFrag(frag)))) { console.log(`BROKEN ${idx} -> ${e.href}`); broken++; }
  }
}
// Languages: every hreflang alternate and canonical must be a built page, and every /de or /fr page must have
// an English original at the same path (that is how the languages are linked; see src/i18n/README.md).
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const pagePath = '/' + relative(DIST, file).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '');
  for (const m of html.matchAll(/<link rel="(?:alternate|canonical)"(?: hreflang="([^"]+)")? href="https:\/\/passkeel\.com([^"]*)"/g)) {
    checked++;
    if (!resolve(m[2] || '/')) { console.log(`BROKEN ${m[1] ? `hreflang=${m[1]}` : 'canonical'} ${pagePath} -> ${m[2]}`); broken++; }
  }
  const loc = LOCALE_DIRS.find((l) => pagePath === `/${l}/` || pagePath.startsWith(`/${l}/`));
  if (loc) {
    checked++;
    const en = pagePath.slice(loc.length + 1) || '/';
    if (!resolve(en)) { console.log(`NO ENGLISH ORIGINAL ${pagePath} (expected ${en})`); broken++; }
  }
}
console.log(`${files.length} pages, ${checked} internal links checked, ${broken} broken`);
process.exit(broken ? 1 : 0);
