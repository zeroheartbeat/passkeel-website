#!/usr/bin/env node
// Cross-post PassKeel blog posts from this repo to DEV.to and Hashnode, with the canonical URL
// pointing back to passkeel.com (the SEO "original"). Single source of truth = the markdown in
// src/content/blog. Safe to run repeatedly — it UPDATES existing cross-posts instead of duplicating.
//
// This mirrors delta1labs-site/scripts/crosspost.mjs, adapted for PassKeel:
//   - SITE is passkeel.com, canonical is /blog/<slug>/ (same path shape).
//   - The SAME dev.to + Hashnode (@clustron Pro) accounts are reused — identical secret values.
//   - Hashnode target is the delta1labs publication (operator's choice: PassKeel posts live there),
//     resolved by HOST so it can never land in the wrong publication that the token also owns.
//   - Idempotency matches the FULL canonical URL (host must be passkeel.com), so a PassKeel post can
//     never update a delta1labs post that happens to share a slug inside the shared publication.
//
// Secrets are read from the ENVIRONMENT — never passed on the command line or stored in the repo:
//   DEVTO_API_KEY            dev.to API key (dev.to -> Settings -> Extensions -> "DEV Community API Keys")
//   HASHNODE_TOKEN           Hashnode Personal Access Token (Pro) — same token delta1labs uses
//   HASHNODE_PUBLICATION_ID  optional override; otherwise resolved by TARGET_HASHNODE_HOST below
//
// Usage:
//   node scripts/crosspost.mjs <slug> [--publish] [--devto] [--hashnode] [--tags privacy,automation]
//   node scripts/crosspost.mjs --all  [--publish] [--devto] [--hashnode]
//     <slug>       filename (no .md) under src/content/blog, e.g. introducing-passkeel
//     --all        cross-post every post in src/content/blog (skips draft:true and crosspost:false)
//     --publish    publish live (default: create as DRAFT so you can review first)
//     --devto      only dev.to     (default: both platforms)
//     --hashnode   only Hashnode
//     --tags       comma list (max 4 for dev.to). Defaults to sanitized front-matter tags.
//     --list       print the slugs that would be cross-posted and exit (no network, no secrets needed)
//
// ENGLISH ONLY. Translations live in locale subfolders (src/content/blog/de/, src/content/blog/fr/, src/content/blog/es/) and must
// NEVER be cross-posted (they would create duplicate public posts). englishPostFiles() below reads only the .md
// files directly in src/content/blog, and a <slug> containing a folder separator is refused.
//
// Idempotency: remembers created post ids in scripts/.crosspost-state.json AND, when that's missing
// (e.g. in CI), looks the post up by its canonical URL before creating — so it never duplicates even
// without persisted state.

import { readFileSync, existsSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BLOG_DIR = join(ROOT, 'src', 'content', 'blog');
const SITE = 'https://passkeel.com';
// PassKeel posts are published INTO the delta1labs publication (operator's choice). Resolve it by host
// rather than trusting edges[0], because the @clustron token owns several publications. An explicit
// HASHNODE_PUBLICATION_ID env var still wins if set.
const TARGET_HASHNODE_HOST = 'delta1labs.hashnode.dev';
const STATE_PATH = join(ROOT, 'scripts', '.crosspost-state.json');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- args ----
const args = process.argv.slice(2);
const flag = (n) => args.includes('--' + n);
const opt = (n) => { const a = args.find((x) => x.startsWith(`--${n}=`)); if (a) return a.split('=')[1];
  const i = args.indexOf('--' + n); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : undefined; };

const all = flag('all');
const slugArg = args.find((a) => !a.startsWith('--'));
const publish = flag('publish');
const onlyDevto = flag('devto');
const onlyHashnode = flag('hashnode');
const doDevto = onlyDevto || !onlyHashnode;
const doHashnode = onlyHashnode || !onlyDevto;

if (!all && !slugArg) {
  console.error('Usage: node scripts/crosspost.mjs <slug> [--publish] [--devto] [--hashnode]');
  console.error('       node scripts/crosspost.mjs --all [--publish] [--devto] [--hashnode]');
  process.exit(2);
}

function parseFrontmatter(text) {
  text = text.replace(/\r\n?/g, '\n'); // normalize CRLF (git may have converted line endings on Windows)
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split('\n')) {
    const mm = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!mm) continue; // indented lines (faq entries etc.) are ignored — they never reach the body
    let [, k, v] = mm;
    v = v.trim();
    if (v.startsWith('[') && v.endsWith(']')) {
      data[k] = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
    } else {
      data[k] = v.replace(/^['"]|['"]$/g, '');
    }
  }
  return { data, body: m[2] };
}

const state = existsSync(STATE_PATH) ? JSON.parse(readFileSync(STATE_PATH, 'utf8')) : {};

// dev.to: fetch the account's own articles once, to find existing cross-posts by canonical_url.
let devtoMine = null;
async function devtoIdByCanonical(key, canonical) {
  if (!devtoMine) {
    devtoMine = [];
    for (let page = 1; page <= 20; page++) {
      const r = await fetch(`https://dev.to/api/articles/me/all?per_page=100&page=${page}`, { headers: { 'api-key': key } });
      if (!r.ok) break;
      const arr = await r.json().catch(() => []);
      if (!Array.isArray(arr) || arr.length === 0) break;
      devtoMine.push(...arr);
      if (arr.length < 100) break;
    }
  }
  const hit = devtoMine.find((a) => a.canonical_url === canonical);
  return hit ? hit.id : null;
}

async function devtoUpsert(slug, article, canonical) {
  const key = process.env.DEVTO_API_KEY;
  if (!key) { console.error('  dev.to: DEVTO_API_KEY not set — skipping.'); return; }
  let id = state[slug]?.devtoId ?? (await devtoIdByCanonical(key, canonical));
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch(id ? `https://dev.to/api/articles/${id}` : 'https://dev.to/api/articles', {
      method: id ? 'PUT' : 'POST',
      headers: { 'api-key': key, 'content-type': 'application/json' },
      body: JSON.stringify({ article }),
    });
    if (res.status === 429) { console.log('  dev.to: rate-limited, waiting 30s…'); await sleep(30000); continue; }
    const json = await res.json().catch(() => ({}));
    if (!res.ok) { console.error(`  dev.to: HTTP ${res.status}: ${JSON.stringify(json)}`); return; }
    state[slug] = { ...(state[slug] ?? {}), devtoId: json.id };
    console.log(`  dev.to: ${id ? 'updated' : 'created'} → ${json.url}`);
    return;
  }
}

async function gql(query, variables) {
  const res = await fetch('https://gql-beta.hashnode.com/', {  // gql.hashnode.com was retired 2026-05-13
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: process.env.HASHNODE_TOKEN },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json().catch(() => ({}));
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data;
}

// Resolve the Hashnode publication id to publish into. Prefers the explicit env override, otherwise
// picks the publication whose host matches TARGET_HASHNODE_HOST (so it never grabs the wrong one that
// the token also owns). Returns { id, host } or null.
let resolvedPub = undefined;
async function resolveHashnodePub() {
  if (resolvedPub !== undefined) return resolvedPub;
  const d = await gql(`query { me { username publications(first: 20) { edges { node { id title url } } } } }`);
  const edges = d?.me?.publications?.edges ?? [];
  if (edges.length === 0) {
    console.error(`  hashnode: no writable publication (me=@${d?.me?.username ?? '?'}) — check HASHNODE_TOKEN is a valid Hashnode PRO token. Skipping.`);
    resolvedPub = null; return null;
  }
  const byHost = edges.map((e) => ({ id: e.node.id, host: new URL(e.node.url).host }));
  const envId = process.env.HASHNODE_PUBLICATION_ID;
  let pick = envId ? byHost.find((p) => p.id === envId) : byHost.find((p) => p.host === TARGET_HASHNODE_HOST);
  if (!pick) {
    console.error(`  hashnode: target '${envId ?? TARGET_HASHNODE_HOST}' not among @${d?.me?.username}'s publications: ${byHost.map((p) => p.host).join(', ')} — skipping.`);
    resolvedPub = null; return null;
  }
  console.error(`  hashnode: publishing into ${pick.host} (${pick.id})`);
  resolvedPub = pick; return pick;
}

async function hashnodeUpsert(slug, fm, bodyAbs, canonical, tags, coverImage) {
  const token = process.env.HASHNODE_TOKEN;
  if (!token) { console.error('  hashnode: HASHNODE_TOKEN not set — skipping.'); return; }
  const pub = await resolveHashnodePub();
  if (!pub) return;
  const tagObjs = tags.map((t) => ({ slug: t, name: t }));
  // Hashnode caps titles at 150 chars; the canonical post on the site keeps the full title.
  const hnTitle = fm.title.length <= 150 ? fm.title : fm.title.slice(0, 150).replace(/\s+\S*$/, '').trimEnd();
  const existing = state[slug]?.hashnodeId;
  if (existing) {
    const d = await gql(`mutation($input: UpdatePostInput!){ updatePost(input:$input){ post { id url } } }`,
      { input: { id: existing, title: hnTitle, contentMarkdown: bodyAbs, tags: tagObjs, ...(coverImage ? { coverImage } : {}) } });
    console.log(`  hashnode: updated → ${d.updatePost.post.url}`);
  } else {
    const d = await gql(`mutation($input: PublishPostInput!){ publishPost(input:$input){ post { id url } } }`,
      { input: { title: hnTitle, contentMarkdown: bodyAbs, publicationId: pub.id, tags: tagObjs, originalArticleURL: canonical, ...(coverImage ? { coverImage } : {}) } });
    state[slug] = { ...(state[slug] ?? {}), hashnodeId: d.publishPost.post.id };
    console.log(`  hashnode: created → ${d.publishPost.post.url}`);
  }
}

async function crosspost(slug) {
  if (!isEnglishSlug(slug)) { console.error(`- ${slug}: not an English post in src/content/blog — skipped`); return; }
  const mdPath = join(BLOG_DIR, `${slug}.md`);
  if (!existsSync(mdPath)) { console.error(`Post not found: ${mdPath}`); return; }
  const { data: fm, body } = parseFrontmatter(readFileSync(mdPath, 'utf8'));

  if (fm.draft === 'true' || fm.draft === true) { console.log(`- ${slug}: draft — skipped`); return; }
  if (fm.crosspost === 'false') { console.log(`- ${slug}: crosspost:false — skipped`); return; }

  const canonical = `${SITE}/blog/${slug}/`;
  const bodyAbs = body.replace(/\]\((\/[^)]*)\)/g, `](${SITE}$1)`); // relative links/images → absolute
  // PassKeel posts carry no ogImage front-matter; fall back to the generated OG card for the slug.
  const coverImage = fm.ogImage ? new URL(fm.ogImage, SITE).href : `${SITE}/blog/og/${slug}.png`;

  // dev.to wants lowercase alphanumeric tags, max 4.
  const TAGMAP = { 'ci/cd': 'cicd' };
  const tagsInput = (opt('tags')?.split(',') ?? fm.tags ?? [])
    .map((t) => { const s = String(t).toLowerCase().trim(); return (TAGMAP[s] ?? s).replace(/[^a-z0-9]/g, ''); })
    .filter(Boolean);
  const tags = [...new Set(tagsInput)].slice(0, 4);
  if (tags.length === 0) tags.push('privacy');

  console.log(`\n"${fm.title}"  (canonical ${canonical}) [${publish ? 'PUBLISH' : 'draft'}] tags: ${tags.join(', ')}`);

  if (doDevto) {
    const article = { title: fm.title, body_markdown: bodyAbs, published: publish, canonical_url: canonical, description: fm.description, tags, ...(coverImage ? { main_image: coverImage } : {}) };
    await devtoUpsert(slug, article, canonical);
  }
  if (doHashnode) await hashnodeUpsert(slug, fm, bodyAbs, canonical, tags, coverImage);
}

// ---- run ----
/** English posts only: regular .md files directly in src/content/blog; locale subfolders are never read. */
function englishPostFiles(dir = BLOG_DIR) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith('.md'))
    .map((e) => e.name.slice(0, -3))
    .sort();
}
/** A single <slug> argument must name an English post: no folders (de/x, fr\x), no dots, and the file must exist. */
function isEnglishSlug(slug, dir = BLOG_DIR) {
  return typeof slug === 'string' && /^[a-z0-9][a-z0-9-]*$/i.test(slug) && englishPostFiles(dir).includes(slug);
}
if (!all && !isEnglishSlug(slugArg)) {
  console.error(`Refusing "${slugArg}": only English posts directly in src/content/blog are cross-posted (translations in blog/<locale>/ never are).`);
  process.exit(2);
}
const slugs = all ? englishPostFiles() : [slugArg];
if (flag('list')) { console.log(slugs.join('\n')); process.exit(0); }

// Maintenance: remove duplicate Hashnode posts that share a (passkeel.com) canonical URL (keep oldest).
if (flag('dedupe') && doHashnode && process.env.HASHNODE_TOKEN) {
  const pub = await resolveHashnodePub();
  if (!pub) process.exit(0);
  const byCanon = {};
  let after = null, pages = 0;
  do {
    const d = await gql(`query($host:String!,$after:String){ publication(host:$host){ posts(first:50, after:$after){ edges{ node{ id canonicalUrl publishedAt } } pageInfo{ hasNextPage endCursor } } } }`, { host: pub.host, after });
    const conn = d?.publication?.posts;
    for (const e of conn?.edges ?? []) {
      // Only consider PassKeel's own canonicals, never the delta1labs posts sharing this publication.
      if (String(e.node.canonicalUrl || '').startsWith(SITE)) (byCanon[e.node.canonicalUrl] ??= []).push(e.node);
    }
    after = conn?.pageInfo?.hasNextPage ? conn.pageInfo.endCursor : null;
  } while (after && ++pages < 40);
  let removed = 0;
  for (const [canon, posts] of Object.entries(byCanon)) {
    if (!canon || posts.length < 2) continue;
    posts.sort((a, b) => String(a.publishedAt).localeCompare(String(b.publishedAt))); // oldest first
    for (const dup of posts.slice(1)) {
      await gql(`mutation($input: RemovePostInput!){ removePost(input:$input){ post { id } } }`, { input: { id: dup.id } });
      console.log(`  hashnode: removed duplicate ${dup.id} of ${canon}`);
      removed++;
    }
  }
  console.log(`  hashnode: dedupe complete — removed ${removed}`);
  process.exit(0);
}

// Preload the ids of Hashnode posts that already exist — matched by FULL passkeel.com canonical URL —
// so we UPDATE them instead of creating duplicates, and never touch a delta1labs post in the shared
// publication. Runs for single-slug syncs too (state is empty in CI).
if (doHashnode && process.env.HASHNODE_TOKEN) {
  try {
    const pub = await resolveHashnodePub();
    if (pub) {
      let after = null, n = 0, pages = 0;
      do {
        const d = await gql(`query($host:String!,$after:String){ publication(host:$host){ posts(first:50, after:$after){ edges{ node{ id canonicalUrl } } pageInfo{ hasNextPage endCursor } } } }`, { host: pub.host, after });
        const conn = d?.publication?.posts;
        for (const e of conn?.edges ?? []) {
          const url = String(e.node.canonicalUrl || '');
          if (!url.startsWith(SITE)) continue; // ignore delta1labs posts in the shared publication
          const m = url.match(/\/blog\/([^/]+)\/?$/);
          if (m) { state[m[1]] = { ...(state[m[1]] ?? {}), hashnodeId: e.node.id }; n++; }
        }
        after = conn?.pageInfo?.hasNextPage ? conn.pageInfo.endCursor : null;
      } while (after && ++pages < 40);
      console.log(`  hashnode: preloaded ${n} existing PassKeel post id(s) for idempotent sync`);
    }
  } catch (e) { console.error('  hashnode: preload skipped:', e.message); }
}

try {
  for (const s of slugs) {
    try { await crosspost(s); }
    catch (e) { console.error(`  error (${s}):`, e.message); } // one bad post must not stop the sync
    if (all) await sleep(1500); // be gentle with the API when syncing many
  }
} finally {
  writeFileSync(STATE_PATH, JSON.stringify(state, null, 2));
}
