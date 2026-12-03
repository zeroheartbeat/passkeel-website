// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Custom domain (public/CNAME = passkeel.com), so the base stays '/'.
export default defineConfig({
  site: 'https://passkeel.com',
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
  },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404') })],
  vite: { plugins: [tailwindcss()] },
});
