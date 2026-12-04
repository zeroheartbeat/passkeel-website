// Pulls the live plans (GET <API>/v1/plans) into src/data/plans.json, which consts.ts turns into PLANS.
// Rebuild afterwards so the static pages carry the new numbers. Docs and blog posts quote some limits
// in their text; those are not rewritten: search src/content for the old numbers by hand.
//   npm run sync:plans                 (https://api.passkeel.com)
//   npm run sync:plans -- http://127.0.0.1:8765
import { writeFileSync } from 'node:fs';

const api = (process.argv[2] || 'https://api.passkeel.com').replace(/\/$/, '');
const KEYS = ['id', 'name', 'public', 'sort', 'monthly_cents', 'annual_cents', 'extra_seat_cents', 'max_profiles', 'max_seats',
  'storage_bytes', 'profile_cap_bytes', 'versions', 'max_run_profiles', 'max_schedules', 'max_followers', 'kyc_required'];
const snake = (k) => k.replace(/[A-Z]/g, (c) => '_' + c.toLowerCase());

const r = await fetch(`${api}/v1/plans`, { cache: 'no-store' });
if (!r.ok) { console.error(`${api}/v1/plans: HTTP ${r.status}`); process.exit(1); }
const body = await r.json();
const list = Array.isArray(body) ? body : body?.plans;
if (!Array.isArray(list)) { console.error('Unexpected answer: no plan list.'); process.exit(1); }
const plans = [];
for (const raw of list) {
  const o = Object.fromEntries(Object.entries(raw).map(([k, v]) => [snake(k), v]));
  if (typeof o.id !== 'string' || typeof o.max_profiles !== 'number' || typeof o.monthly_cents !== 'number') {
    console.error(`Plan ${o.id ?? '?'} is not in the server-controlled format (max_profiles, monthly_cents, ...). Is the server updated?`);
    process.exit(1);
  }
  if (o.public === false) continue;
  plans.push(Object.fromEntries(KEYS.filter((k) => k in o).map((k) => [k, o[k]])));
}
if (!plans.length) { console.error('No public plans in the answer; nothing written.'); process.exit(1); }
plans.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
const out = new URL('../src/data/plans.json', import.meta.url);
writeFileSync(out, '[\n' + plans.map((p) => '  ' + JSON.stringify(p)).join(',\n') + '\n]\n');
console.log(`Wrote ${plans.length} plans to src/data/plans.json: ${plans.map((p) => `${p.name} ${p.max_profiles}`).join(', ')}. Now run npm run build.`);
