// Pulls the live plans (GET <API>/v1/plans) into src/data/plans.json, which consts.ts turns into PLANS.
// Rebuild afterwards so the static pages carry the new numbers. Docs and blog posts quote some limits
// in their text; those are not rewritten: search src/content for the old numbers by hand.
//   npm run sync:plans                 (https://api.passkeel.com)
//   npm run sync:plans -- http://127.0.0.1:8765
import { readFileSync, writeFileSync } from 'node:fs';

const api = (process.argv[2] || 'https://api.passkeel.com').replace(/\/$/, '');
// The fields kept, as GET /v1/plans names them (passkeel-dev server/src/plans.rs, D556).
const KEYS = ['id', 'name', 'public', 'sort', 'monthlyCents', 'annualCents', 'extraSeatCents', 'maxExtraSeats', 'maxProfiles', 'maxSeats',
  'storageBytes', 'profileCapBytes', 'versions', 'maxRunProfiles', 'maxSchedules', 'maxFollowers', 'outsideSharing', 'kycRequired',
  // Pricing v2 (17 Dec 2026): mail accounts, plan features and Outreach. A server that does not send them yet keeps the
  // values already in plans.json (merged below), so a sync never drops them.
  'mailAccounts', 'api', 'recorder', 'outreachLeads', 'badgeRemovable'];

const r = await fetch(`${api}/v1/plans`, { cache: 'no-store' });
if (!r.ok) { console.error(`${api}/v1/plans: HTTP ${r.status}`); process.exit(1); }
const body = await r.json();
const list = Array.isArray(body) ? body : body?.plans;
if (!Array.isArray(list)) { console.error('Unexpected answer: no plan list.'); process.exit(1); }
const V2 = ['mailAccounts', 'api', 'recorder', 'outreachLeads', 'badgeRemovable'];
let before = [];
try { before = JSON.parse(readFileSync(new URL('../src/data/plans.json', import.meta.url), 'utf8')); } catch { /* first run */ }
const plans = [];
for (const raw of list) {
  const o = raw;
  if (typeof o.id !== 'string' || typeof o.maxProfiles !== 'number' || !('monthlyCents' in o) || typeof o.storageBytes !== 'number') {
    console.error(`Plan ${o.id ?? '?'} is not in the server-controlled format (maxProfiles, monthlyCents, ...). Is the server updated?`);
    process.exit(1);
  }
  if (o.public === false) continue;
  const kept = Object.fromEntries(KEYS.filter((k) => k in o).map((k) => [k, o[k]]));
  const old = before.find((b) => b.id === o.id) || {};
  for (const k of V2) if (!(k in kept) && k in old) kept[k] = old[k];
  plans.push(kept);
}
if (!plans.length) { console.error('No public plans in the answer; nothing written.'); process.exit(1); }
plans.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
const out = new URL('../src/data/plans.json', import.meta.url);
writeFileSync(out, '[\n' + plans.map((p) => '  ' + JSON.stringify(p)).join(',\n') + '\n]\n');
console.log(`Wrote ${plans.length} plans to src/data/plans.json: ${plans.map((p) => `${p.name} ${p.maxProfiles}`).join(', ')}. Now run npm run build.`);
