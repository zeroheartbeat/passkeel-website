// THE single source of truth for "which page exists in which locale". It is computed from the files, so it
// cannot drift from what is built:
//
//   static pages   src/pages/<locale>/**.astro|.md        e.g. src/pages/de/index.astro   -> /de/
//                                                               src/pages/de/pricing.astro -> /de/pricing
//   docs           src/content/docs/<locale>/<path>.md    e.g. .../docs/de/sync/versions.md -> /de/docs/sync/versions
//   blog posts     src/content/blog/<locale>/<slug>.md    e.g. .../blog/de/why-we-built-keel.md -> /de/blog/why-we-built-keel
//   blog index     /<locale>/blog and its RSS feed exist as soon as the locale has one post.
//
// Routes are stored as the ENGLISH path they translate ('/', '/pricing', '/docs/sync/versions'), so the same key
// links the English page and its translations (switcher, hreflang, localizePath). A translation must use the
// same path/slug as its English original; the docs and blog route files check this at build time.
//
// Runs at build time only (Node): pages and layouts are rendered on the server, never in the browser.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { PREFIXED_LOCALES, type Locale } from './config';

const ROOT = process.cwd();

function walk(dir: string, rel = ''): string[] {
  const abs = join(dir, rel);
  if (!existsSync(abs)) return [];
  return readdirSync(abs).flatMap((f) => {
    const r = rel ? `${rel}/${f}` : f;
    return statSync(join(dir, r)).isDirectory() ? walk(dir, r) : [r];
  });
}

/** 'getting-started/index.md' -> 'getting-started'; 'faq.md' -> 'faq'. */
export const slugFromFile = (rel: string) => rel.replace(/\.(md|mdx)$/, '').replace(/(^|\/)index$/, '');

function pageRoute(rel: string): string | null {
  if (!/\.(astro|md|mdx|html)$/.test(rel)) return null; // endpoints (.ts) are not pages
  if (rel.includes('[') || rel.split('/').some((s) => s.startsWith('_'))) return null; // dynamic routes: content below
  const p = rel.replace(/\.(astro|md|mdx|html)$/, '').replace(/(^|\/)index$/, '');
  return p ? `/${p}` : '/';
}

function compute(): Record<Locale, Set<string>> {
  const out = { en: new Set<string>() } as Record<Locale, Set<string>>;
  for (const l of PREFIXED_LOCALES) {
    const set = new Set<string>();
    for (const f of walk(join(ROOT, 'src/pages', l))) { const r = pageRoute(f); if (r) set.add(r); }
    for (const f of walk(join(ROOT, 'src/content/docs', l))) if (/\.mdx?$/.test(f)) set.add(`/docs/${slugFromFile(f)}`);
    const posts = walk(join(ROOT, 'src/content/blog', l)).filter((f) => /^[^/]+\.mdx?$/.test(f));
    for (const f of posts) set.add(`/blog/${slugFromFile(f)}`);
    if (posts.length) set.add('/blog');
    out[l] = set;
  }
  return out;
}

let cache: Record<Locale, Set<string>> | undefined;
/** English-equivalent paths that exist in each non-default locale. English has every page (`en` is empty here). */
export function translatedRoutes(): Record<Locale, Set<string>> {
  // Computed once per build; in `astro dev` it is recomputed on every request so new files show up at once.
  if (!cache || import.meta.env?.DEV) cache = compute();
  return cache;
}

/**
 * Markdown link targets in translated docs, blog posts and .md pages (src/pages/<locale>/*.md; remark plugin in
 * astro.config.mjs): '/docs/sync' in
 * src/content/docs/de/... becomes '/de/docs/sync' when that page is translated, and stays English otherwise.
 * Rendered Markdown is cached in node_modules/.astro; delete that folder if a link still points at English after
 * its target was translated (CI always builds from scratch).
 */
export function remarkLocaleLinks() {
  return (tree: any, file: any) => {
    const path = String(file?.path || file?.history?.[0] || '').replace(/\\/g, '/');
    const m = path.match(/\/src\/(?:content\/(?:docs|blog)|pages)\/([a-z]{2})\//);
    const locale = m?.[1] as Locale | undefined;
    if (!locale || !(PREFIXED_LOCALES as string[]).includes(locale)) return;
    const routes = translatedRoutes()[locale];
    const walk = (n: any) => {
      if ((n.type === 'link' || n.type === 'definition') && typeof n.url === 'string' && n.url.startsWith('/') && !n.url.startsWith('//')) {
        const [, p, rest] = n.url.match(/^([^?#]*)(.*)$/);
        const en = p.length > 1 ? p.replace(/\/+$/, '') : '/';
        if (!/\.[a-z0-9]+$/i.test(en) && routes.has(en)) n.url = (en === '/' ? `/${locale}/` : `/${locale}${en}`) + rest;
      }
      (n.children || []).forEach(walk);
    };
    walk(tree);
  };
}
