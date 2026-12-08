// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRIVACY_EMAIL, PRIVACY_MAILTO } from './src/contacts.mjs';
import { LOCALES, DEFAULT_LOCALE } from './src/i18n/config';
import { remarkLocaleLinks } from './src/i18n/routes';

/** Markdown: %PRIVACY_EMAIL% / %PRIVACY_MAILTO% in text and link targets become the address in src/contacts.mjs. */
const remarkContacts = () => (/** @type {any} */ tree) => {
  const fill = (/** @type {string} */ s) => s.replaceAll('%PRIVACY_MAILTO%', PRIVACY_MAILTO).replaceAll('%PRIVACY_EMAIL%', PRIVACY_EMAIL);
  const walk = (/** @type {any} */ n) => {
    if (typeof n.value === 'string') n.value = fill(n.value);
    if (typeof n.url === 'string') n.url = fill(n.url);
    (n.children || []).forEach(walk);
  };
  walk(tree);
};

// Production is the custom domain (passkeel.com), served from '/'. Until DNS points at GitHub Pages, the
// preview lives at https://zeroheartbeat.github.io/passkeel-website/: the deploy workflow then gets SITE_BASE
// (repo variable) = '/passkeel-website'. Astro prefixes its own assets via `base`, and the hook below prefixes
// the site's hand-written root-relative links after the build. Delete the SITE_BASE variable once passkeel.com
// is live (see README).
const BASE = (process.env.SITE_BASE || '').replace(/\/$/, '');
const SEG = BASE.replace(/^\//, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** @returns {import('astro').AstroIntegration} */
const previewBase = () => ({
  name: 'preview-base',
  hooks: {
    'astro:build:done': ({ dir }) => {
      if (!BASE) return;
      const notYet = `(?!\\/|${SEG}\\/)`; // a root-relative path not already under BASE
      const attr = new RegExp(`(\\s(?:href|src|action|content|data-search-index)=")\\/${notYet}`, 'g');
      const srcsetItem = new RegExp(`(^|,\\s*)\\/${notYet}`, 'g');
      const refresh = new RegExp(`(content="\\d+;\\s*url=)\\/${notYet}`, 'g');
      const walk = (/** @type {string} */ d) => readdirSync(d).forEach((f) => {
        const p = join(d, f);
        if (statSync(p).isDirectory()) return walk(p);
        if (p.endsWith('.html')) {
          const s = readFileSync(p, 'utf8')
            .replace(attr, `$1${BASE}/`)
            .replace(/(\ssrcset=")([^"]*)"/g, (_m, a, v) => `${a}${v.replace(srcsetItem, `$1${BASE}/`)}"`)
            .replace(/fetch\((['"])\/search-index\.json\1\)/g, `fetch('${BASE}/search-index.json')`)
            .replace(refresh, `$1${BASE}/`);
          writeFileSync(p, s);
        } else if (p.endsWith('search-index.json')) { // also de/search-index.json, fr/search-index.json
          const items = JSON.parse(readFileSync(p, 'utf8')).map((/** @type {any} */ e) => ({ ...e, href: BASE + e.href }));
          writeFileSync(p, JSON.stringify(items));
        }
      });
      walk(fileURLToPath(dir));
    },
  },
});

export default defineConfig({
  site: 'https://passkeel.com',
  base: BASE || undefined,
  trailingSlash: 'ignore',
  // Short URLs people may type or that other products link to.
  redirects: {
    '/features': '/products',
    '/legal/privacy': '/privacy',
    '/legal/terms': '/terms',
    '/usage-policy': '/aup',
    '/acceptable-use': '/aup',
    '/changelog': '/release-notes',
    '/signin': '/account',
    '/login': '/account',
    '/products/keel-engine': '/products/keel-browser',
    '/keel': '/products/keel-browser',
  },
  // Languages (src/i18n/config.ts): English at the plain addresses, the others under /<locale>/. Which pages exist
  // in which language is decided by the files (src/i18n/routes.ts); there is no English fallback under /de or /fr.
  i18n: {
    locales: [...LOCALES],
    defaultLocale: DEFAULT_LOCALE,
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({ i18n: { defaultLocale: DEFAULT_LOCALE, locales: Object.fromEntries(LOCALES.map((l) => [l, l])) }, filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404') && !/\/admin(\/|$)/.test(page) && !/\/thanks\/?$/.test(page) && !/\/fingerprint-check\/?$/.test(page) /* launch gating (D610): back in when the page goes public */ }), previewBase()],
  // remarkLocaleLinks: in translated docs and posts, links to translated pages stay in that language.
  markdown: { remarkPlugins: [remarkContacts, remarkLocaleLinks] },
  vite: { plugins: [tailwindcss()] },
});
