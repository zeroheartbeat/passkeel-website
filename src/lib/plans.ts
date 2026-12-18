// Plan data shared by the build (consts.ts PLANS) and the browser (/pricing reads live values from
// GET <API>/v1/plans and re-renders the numbers with the same functions, so both always agree).
// src/data/plans.json is the build-time copy; `npm run sync:plans` refreshes it from the API.

/** One plan from GET /v1/plans (passkeel-dev server/src/plans.rs `public_json`, D556), keys in
 *  snake_case after normalizePlans. Prices in cents: monthly per month (null = not sold monthly, e.g.
 *  Free), annual for the WHOLE year (null = no yearly option), extra seat per month (null = not sold).
 *  Pricing v2 (17 Dec 2026, docs/PRICING_V2.md in passkeel-dev) adds mail accounts, the API and recorder
 *  features, Outreach leads and whether the "Sent with PassKeel" line can be removed. */
export type ApiPlan = {
  id: string;
  name: string;
  public?: boolean;
  sort?: number;
  monthly_cents: number | null;
  annual_cents: number | null;
  extra_seat_cents: number | null;
  max_extra_seats?: number;
  max_profiles: number;
  /** Mail accounts in Mails (2.3, server plans.rs `maxMailAccounts`); older servers leave it out. */
  max_mail_accounts?: number;
  max_seats: number | null;
  /** 0: no sync on this plan. */
  storage_bytes: number;
  profile_cap_bytes: number;
  versions: number;
  max_run_profiles?: number;
  max_schedules?: number;
  max_followers?: number;
  outside_sharing?: boolean;
  kyc_required?: boolean;
  mail_accounts?: number;
  /** Local API used with an API key (browser automation through it). */
  api?: boolean;
  /** Recorder and schedules. */
  recorder?: boolean;
  /** Leads an Outreach workspace may store; 0 = no Outreach. */
  outreach_leads?: number;
  /** The "Sent with PassKeel" line on Outreach mail can be removed. */
  badge_removable?: boolean;
};

export const PLANS_API = 'https://api.passkeel.com';

const snake = (k: string) => k.replace(/[A-Z]/g, (c) => '_' + c.toLowerCase());

/** Accepts { plans: [...] } or an array, camelCase or snake_case. Plans without the D556 fields
 *  (an older server: no monthlyCents/maxProfiles at the top level) are dropped. */
export function normalizePlans(raw: unknown): ApiPlan[] {
  const list = Array.isArray(raw) ? raw : raw && typeof raw === 'object' && Array.isArray((raw as any).plans) ? (raw as any).plans : [];
  const out: ApiPlan[] = [];
  for (const r of list) {
    if (!r || typeof r !== 'object') continue;
    const o: any = {};
    for (const [k, v] of Object.entries(r)) o[snake(k)] = v;
    if (typeof o.id !== 'string' || typeof o.max_profiles !== 'number' || !('monthly_cents' in o) || typeof o.storage_bytes !== 'number') continue;
    // Pricing v2 values the server may send only inside `limits` (features, outreachLeads, outreachBadgeRemovable).
    const lim = o.limits && typeof o.limits === 'object' ? o.limits : null;
    const feat = lim && lim.features && typeof lim.features === 'object' ? lim.features : null;
    if (feat) {
      if (o.api === undefined && typeof feat.api === 'boolean') o.api = feat.api;
      if (o.recorder === undefined && typeof feat.recorder === 'boolean') o.recorder = feat.recorder;
    }
    if (lim) {
      if (o.outreach_leads === undefined && typeof lim.outreachLeads === 'number') o.outreach_leads = lim.outreachLeads;
      if (o.badge_removable === undefined && typeof lim.outreachBadgeRemovable === 'boolean') o.badge_removable = lim.outreachBadgeRemovable;
    }
    out.push(o as ApiPlan);
  }
  return out.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
}

/** The server already sells pricing v2 (it says which plans have the API and the recorder). An older answer
 *  carries the plans of before 17 Dec 2026, so /pricing keeps its published numbers instead of mixing the two. */
export const isPricingV2 = (plans: ApiPlan[]) => plans.length > 0 && plans.every((p) => typeof p.api === 'boolean' && typeof p.recorder === 'boolean');

/** The words and number style of the plan texts in one language. Templates fill {n}, {price}, {seats}, {size}, {max}.
 *  English is PLAN_TEXT_EN; German, French and Spanish live in src/i18n/pages/pricing/client-<locale>.ts (also used by
 *  the browser when /de/pricing, /fr/pricing or /es/pricing refreshes the numbers live). */
export type PlanText = {
  /** Intl locale for counts (1,000 / 1.000 / 1 000). */
  intl: string;
  /** Decimal separator for prices and sizes ('.' or ','). */
  decimal: string;
  /** A price: '${n}' (English) or '{n} $'. */
  money: string;
  gb: string;
  mb: string;
  /** "3 included" (members on a plan that sells extra members). */
  seatsIncluded: string;
  /** "1 member", "3 members"; with "included" when extra members are sold. */
  seatOne: string;
  seatMany: string;
  seatOneIncluded: string;
  seatManyIncluded: string;
  /** Card highlight: "Extra members $2.50 a month each, up to 200 in all" (each plan its own price and cap). */
  extraSeats: string;
  hProfiles: string;
  hStorage: string;
  /** Card highlight of a plan without sync. */
  hNoSync: string;
  hMail: string;
  /** Card highlight of the plan without the API: what every plan has. */
  hBasics: string;
  /** With the API, without the recorder. */
  hApi: string;
  /** With the API and the recorder. */
  hRecorder: string;
  /** Outreach with the "Sent with PassKeel" line shown. */
  hOutreach: string;
  /** Outreach, the line removable. */
  hOutreachClean: string;
  freeNote: string;
  monthlyNote: string;
  annualNote: string;
  monthlyOnly: string;
  /** Comparison cell: "$2.50 / month each, up to 200 in all" (each plan its own). */
  extraSeatCell: string;
  /** Comparison cell: the yearly total, "$58.80 a year". */
  annualTotalCell: string;
  /** Sync storage cell of a plan without sync. */
  noSync: string;
  /** "Sent with PassKeel" cell: shown / removable. */
  badgeShown: string;
  badgeRemovable: string;
  /** An empty cell. */
  none: string;
};

export const PLAN_TEXT_EN: PlanText = {
  intl: 'en-US',
  decimal: '.',
  money: '${n}',
  gb: 'GB',
  mb: 'MB',
  seatsIncluded: '{n} included',
  seatOne: '{n} member',
  seatMany: '{n} members',
  seatOneIncluded: '{n} member included',
  seatManyIncluded: '{n} members included',
  extraSeats: 'Extra members {price} a month each, up to {max} in all',
  hProfiles: '{n} browser profiles, {seats}',
  hStorage: '{size} encrypted sync storage',
  hNoSync: 'Profiles stay on this computer (no sync)',
  hMail: '{n} mail accounts in Mails',
  hBasics: 'Anti-detect browser, proxies, extensions and Mails',
  hApi: 'Local API and browser automation',
  hRecorder: 'Local API, recorder and schedules',
  hOutreach: 'Outreach with {n} leads',
  hOutreachClean: 'Outreach with {n} leads, no “Sent with PassKeel” line',
  freeNote: 'No card needed · free forever',
  monthlyNote: 'Billed monthly · {price} / month yearly',
  annualNote: 'Billed {price} once a year',
  monthlyOnly: 'Billed monthly only',
  extraSeatCell: '{price} / month each, up to {max} in all',
  annualTotalCell: '{price}',
  noSync: 'No sync',
  badgeShown: 'Shown',
  badgeRemovable: 'Removable',
  none: '—',
};

/** Fill {key} placeholders. */
const fill = (tpl: string, vars: Record<string, string>) => Object.entries(vars).reduce((s, [k, v]) => s.split(`{${k}}`).join(v), tpl);

const nf = new Intl.NumberFormat('en-US');
export const count = (n: number, T: PlanText = PLAN_TEXT_EN) => (T.intl === 'en-US' ? nf : new Intl.NumberFormat(T.intl)).format(n);
/** Dollars: 5 → "5", 1068 → "1,068" (the language's grouping), 4.9 → "4.90" ("4,90" with a decimal comma). */
export const dollars = (n: number, T: PlanText = PLAN_TEXT_EN) => (Number.isInteger(n) ? count(n, T) : n.toFixed(2).replace('.', T.decimal));
/** A price with its dollar sign where the language puts it: "$5" / "5 $". */
export const money = (n: number, T: PlanText = PLAN_TEXT_EN) => fill(T.money, { n: dollars(n, T) });
/** Bytes → "200 MB", "2 GB" (binary units, as the app counts). */
export function size(b: number, T: PlanText = PLAN_TEXT_EN): string {
  const gb = b / 1024 ** 3;
  if (gb >= 1) return `${Number.isInteger(gb) ? gb : gb.toFixed(1).replace('.', T.decimal)} ${T.gb}`;
  return `${Math.round(b / 1024 ** 2)} ${T.mb}`;
}

/** What the site shows for a plan. */
export type PlanView = {
  id: string;
  name: string;
  monthly: number;
  /** Per month, billed yearly. */
  annual: number | null;
  /** The whole year's price. */
  annualTotal: number | null;
  /** Extra member, per month. */
  extraSeat: number | null;
  /** Plans that sell extra members: the most members a checkout can ask for (included +
   *  max_extra_seats); null for plans without extra members. */
  seatMax: number | null;
  /** Members included in the plan (the checkout minimum of a plan that sells extra members). */
  seatMin: number | null;
  profiles: string;
  /** Mail accounts, or '' when the plan data has no number for them. */
  mailAccounts: string;
  seats: string;
  /** The plan has sync (storage above 0). */
  sync: boolean;
  storage: string;
  profileCap: string;
  versions: string;
  mail: string;
  api: boolean;
  recorder: boolean;
  /** Outreach leads, 0 = no Outreach. */
  leads: number;
  badgeRemovable: boolean;
  highlights: string[];
};

export function view(p: ApiPlan, T: PlanText = PLAN_TEXT_EN): PlanView {
  const monthly = (p.monthly_cents ?? 0) / 100;
  // Per month when billed yearly, rounded to the cent (5880 a year -> 4.90).
  const annual = p.annual_cents ? Math.round(p.annual_cents / 12) / 100 : null;
  const extraSeat = p.extra_seat_cents ? p.extra_seat_cents / 100 : null;
  const seatsN = p.max_seats ?? 1;
  const n = count(seatsN, T);
  const seatMax = extraSeat ? seatsN + (p.max_extra_seats ?? 0) : null;
  const seats = extraSeat ? fill(T.seatsIncluded, { n }) : n;
  const seatText = fill(seatsN === 1 ? (extraSeat ? T.seatOneIncluded : T.seatOne) : (extraSeat ? T.seatManyIncluded : T.seatMany), { n });
  const sync = p.storage_bytes > 0;
  const api = p.api ?? true;
  const recorder = p.recorder ?? true;
  const leads = p.outreach_leads ?? 0;
  const badgeRemovable = Boolean(p.badge_removable);
  const mail = count(p.mail_accounts ?? 0, T);
  const highlights = [
    fill(T.hProfiles, { n: count(p.max_profiles, T), seats: seatText }),
    sync ? fill(T.hStorage, { size: size(p.storage_bytes, T) }) : T.hNoSync,
    fill(T.hMail, { n: mail }),
    recorder ? T.hRecorder : api ? T.hApi : T.hBasics,
  ];
  if (leads > 0) highlights.push(fill(badgeRemovable ? T.hOutreachClean : T.hOutreach, { n: count(leads, T) }));
  if (extraSeat && seatMax) highlights.push(fill(T.extraSeats, { price: money(extraSeat, T), max: count(seatMax, T) }));
  return {
    id: p.id,
    name: p.name,
    monthly,
    annual,
    annualTotal: p.annual_cents ? p.annual_cents / 100 : null,
    extraSeat,
    seatMin: extraSeat ? seatsN : null,
    seatMax,
    profiles: count(p.max_profiles, T),
    mailAccounts: typeof p.max_mail_accounts === 'number' ? count(p.max_mail_accounts, T) : '',
    seats,
    sync,
    storage: sync ? size(p.storage_bytes, T) : T.noSync,
    profileCap: sync ? size(p.profile_cap_bytes, T) : T.none,
    versions: sync ? count(p.versions, T) : T.none,
    mail,
    api,
    recorder,
    leads,
    badgeRemovable,
    highlights,
  };
}

/** Text of each [data-pv="<key>"] cell for a plan (pricing cards and comparison table). */
export function cells(v: PlanView, T: PlanText = PLAN_TEXT_EN): Record<string, string> {
  const c: Record<string, string> = {
    monthly: dollars(v.monthly, T),
    annual: dollars(v.annual ?? 0, T),
    monthlyCell: money(v.monthly, T),
    annualCell: v.annual === null ? T.none : money(v.annual, T),
    annualTotalCell: v.annualTotal === null ? T.none : fill(T.annualTotalCell, { price: money(v.annualTotal, T) }),
    monthlyNote: v.monthly === 0 ? T.freeNote : fill(T.monthlyNote, { price: money(v.annual ?? v.monthly, T) }),
    annualNote: v.monthly === 0 ? T.freeNote : v.annualTotal ? fill(T.annualNote, { price: money(v.annualTotal, T) }) : T.monthlyOnly,
    extraSeat: v.extraSeat && v.seatMax ? fill(T.extraSeatCell, { price: money(v.extraSeat, T), max: count(v.seatMax, T) }) : T.none,
    profiles: v.profiles,
    // Left out when unknown, so a live refresh from an older server keeps the published number.
    ...(v.mailAccounts ? { mailAccounts: v.mailAccounts } : {}),
    seats: v.seats,
    storage: v.storage,
    profileCap: v.profileCap,
    versions: v.versions,
    mail: v.mail,
    leads: v.leads > 0 ? count(v.leads, T) : T.none,
    badge: v.leads > 0 ? (v.badgeRemovable ? T.badgeRemovable : T.badgeShown) : T.none,
  };
  v.highlights.forEach((h, i) => { c[`h${i}`] = h; });
  return c;
}
