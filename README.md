# passkeel-website

The PassKeel marketing site, docs and legal pages: <https://passkeel.com>. A static site built with
**Astro 5 + Tailwind CSS 4** (same stack as delta1labs-site), deployed to **GitHub Pages** by GitHub Actions.

## Local development

```
npm ci
npm run dev            # http://localhost:4321
npm run build          # static site in dist/
npm run check:links    # after a build: every internal link, #fragment and search-index entry must resolve
npm run preview        # serve dist/
```

Node 18.20+ (CI uses the version withastro/action picks).

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml` (withastro/action builds, actions/deploy-pages
publishes). The repository's Pages source is "GitHub Actions".

The Pages custom domain is set to `passkeel.com` (`public/CNAME` plus the Pages setting), so
`zeroheartbeat.github.io/passkeel-website` redirects there.

**Optional preview mode.** If the site ever has to be served from the github.io path instead (no custom domain),
set the repo variable `SITE_BASE=/passkeel-website` (`MSYS_NO_PATHCONV=1 gh variable set SITE_BASE --body /passkeel-website`
from Git Bash) and remove the Pages custom domain; Astro `base` plus a post-build hook in `astro.config.mjs` then
prefix every link. Delete the variable again before going back to passkeel.com, or every link breaks there.

## Where things live

| What | Where |
|---|---|
| **Installer version / URL / SHA-256** (one-line bump) | `src/consts.ts` → `INSTALLER` |
| Release notes shown on /release-notes and /download | `src/releases.ts` (add an entry per build) |
| Plans and prices (placeholders until checkout is live) | `src/consts.ts` → `PLANS`, `PAID_PLANS_LIVE` |
| Contact addresses | `src/consts.ts` → `SITE` |
| Menus, footer, site-search index | `src/nav.ts` |
| Colours (from the app's `theme.css`) | `src/styles/global.css` |
| App screenshots | `src/assets/shots/` (from passkeel-dev `docs/screenshots`; refresh them when the UI changes) |
| Blog posts | `src/content/blog/*.md` |
| Free tools | `/fingerprint-check` (`src/pages/fingerprint-check.astro`, checks in `src/lib/fpcheck.ts`; one server call, pk-server `GET /v1/tools/ip`, nothing stored; page is `quiet`: no analytics or device label) and `/proxy-checker` (information page; our server never tests visitor proxies). Decisions: passkeel-dev DESIGN.md D610 |
| Docs and legal pages | `src/pages/docs/*.md`, `src/pages/{privacy,terms,aup,telemetry,cookies}.md` |

The app links to `https://passkeel.com/privacy` and `https://passkeel.com/aup`; keep those URLs.

### Releasing a new installer

1. Edit `INSTALLER` in `src/consts.ts`: `version`, `url` (the GitHub release asset in
   zeroheartbeat/passkeel-downloads) and `sha256` (optional; empty points people to the release notes).
2. Add the build to the top of `src/releases.ts`.
3. Push to `main`.

## Download logging

Download buttons link **directly** to the installer file and fire a GET beacon to
`https://telemetry.delta1labs.com/download?product=passkeel&source=<where>&plat=win-x64&vid=…&fp=…&fpd=…`
(`redirect: 'manual'`), mirroring delta1labs-site, because the gateway's file map can be stale. The product slug
`passkeel` must be registered on the Delta1 gateway. Code: `src/components/DownloadScript.astro`,
`src/components/DownloadButton.astro`; visitor id `d1_vid` (first-party cookie scoped to passkeel.com + localStorage)
in `src/layouts/BaseLayout.astro`; device label in `src/lib/deviceHash.ts` (copied from delta1labs-site, frozen hash input).

## Analytics (off by default)

`ANALYTICS` in `src/consts.ts` is empty, so no analytics script loads and no cookie notice is shown. To turn on:

1. Create a **GA4 property** for passkeel.com and/or a **Microsoft Clarity project** (do not reuse Delta1 Labs' IDs).
2. Paste the IDs into `ANALYTICS.ga4` / `ANALYTICS.clarity` and push.
3. A consent notice then appears; trackers load only after "Accept". Update `/cookies` to list their cookies.

## DNS for passkeel.com (owner)

At the DNS provider for passkeel.com (as of 3 Dec 2026 the four GitHub A records and the `www` CNAME already exist,
but the apex **also** has a Vercel A record `216.198.79.1`; delete it, or visitors alternate between the two sites
and GitHub cannot issue the HTTPS certificate):

| Type | Name | Value |
|---|---|---|
| A | `@` | 185.199.108.153 |
| A | `@` | 185.199.109.153 |
| A | `@` | 185.199.110.153 |
| A | `@` | 185.199.111.153 |
| AAAA | `@` | 2606:50c0:8000::153 |
| AAAA | `@` | 2606:50c0:8001::153 |
| AAAA | `@` | 2606:50c0:8002::153 |
| AAAA | `@` | 2606:50c0:8003::153 |
| CNAME | `www` | zeroheartbeat.github.io |

Then in the repo: Settings → Pages → custom domain `passkeel.com` (already set by `public/CNAME`), wait for the
certificate, and tick **Enforce HTTPS**. GitHub redirects `www.passkeel.com` to `passkeel.com` once both records exist.
Optionally verify the domain for the account (Settings → Pages → Verified domains) to prevent takeovers.

Keep the existing `api.passkeel.com` and `download.passkeel.com` records (the PassKeel backend) unchanged.

**Link tracker conflict:** the Vercel link tracker (`click-tracker-ghpages`) currently claims `passkeel.com`.
Move it to a subdomain such as `links.passkeel.com` (add that domain in Vercel, CNAME `links` → Vercel) before
pointing the apex at GitHub Pages, and update any short links that use the apex.

## Content rules

- No undetectability or ban-immunity claims (product requirement PK-12.5).
- No fabricated testimonials, logos, ratings, badges or statistics; numbers come from the product.
- Legal pages carry a "draft pending legal review" note until a lawyer signs them off.
