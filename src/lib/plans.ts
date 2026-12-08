// Plan data shared by the build (consts.ts PLANS) and the browser (/pricing reads live values from
// GET <API>/v1/plans and re-renders the numbers with the same functions, so both always agree).
// src/data/plans.json is the build-time copy; `npm run sync:plans` refreshes it from the API.

/** One plan from GET /v1/plans (passkeel-dev server/src/plans.rs `public_json`, D556), keys in
 *  snake_case after normalizePlans. Prices in cents: monthly per month (null = not sold monthly, e.g.
 *  Free), annual for the WHOLE year (null = no yearly option), extra seat per month (null = not sold). */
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
  max_seats: number | null;
  storage_bytes: number;
  profile_cap_bytes: number;
  versions: number;
  max_run_profiles?: number;
  max_schedules?: number;
  max_followers?: number;
  outside_sharing?: boolean;
  kyc_required?: boolean;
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
    out.push(o as ApiPlan);
  }
  return out.sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
}

/** The words and number style of the plan texts in one language. Templates fill {n}, {price}, {seats}, {size}.
 *  English is PLAN_TEXT_EN; German and French live in src/i18n/pages/pricing/client-<locale>.ts (also used by the
 *  browser when /de/pricing or /fr/pricing refreshes the numbers live). */
export type PlanText = {
  /** Intl locale for counts (1,000 / 1.000 / 1 000). */
  intl: string;
  /** Decimal separator for prices and sizes ('.' or ','). */
  decimal: string;
  /** A price: '${n}' (English) or '{n} $'. */
  money: string;
  gb: string;
  mb: string;
  unlimited: string;
  seatsIncluded: string;
  unlimitedSeats: string;
  seatOne: string;
  seatMany: string;
  seatOneIncluded: string;
  seatManyIncluded: string;
  extraSeats: string;
  noLaunchLimits: string;
  lastVersions: string;
  hProfiles: string;
  hStorage: string;
  everyFeature: string;
  freeNote: string;
  monthlyNote: string;
  annualNote: string;
  monthlyOnly: string;
  extraSeatCell: string;
  notNeeded: string;
};

export const PLAN_TEXT_EN: PlanText = {
  intl: 'en-US',
  decimal: '.',
  money: '${n}',
  gb: 'GB',
  mb: 'MB',
  unlimited: 'Unlimited',
  seatsIncluded: '{n} included',
  unlimitedSeats: 'unlimited seats',
  seatOne: '{n} seat',
  seatMany: '{n} seats',
  seatOneIncluded: '{n} seat included',
  seatManyIncluded: '{n} seats included',
  extraSeats: 'Extra seats {price} a month each',
  noLaunchLimits: 'No daily launch limits',
  lastVersions: 'Last {n} versions of every profile',
  hProfiles: '{n} profiles, {seats}',
  hStorage: '{size} encrypted sync storage',
  everyFeature: 'Every feature included',
  freeNote: 'No card needed · free forever',
  monthlyNote: 'Billed monthly · {price} / month yearly',
  annualNote: 'Billed {price} once a year',
  monthlyOnly: 'Billed monthly only',
  extraSeatCell: '{price} / month each',
  notNeeded: 'Not needed',
};

/** Fill {key} placeholders. */
const fill = (tpl: string, vars: Record<string, string>) => Object.entries(vars).reduce((s, [k, v]) => s.split(`{${k}}`).join(v), tpl);

const nf = new Intl.NumberFormat('en-US');
export const count = (n: number, T: PlanText = PLAN_TEXT_EN) => (T.intl === 'en-US' ? nf : new Intl.NumberFormat(T.intl)).format(n);
/** Dollars: 5 → "5", 3.5 → "3.50" ("3,50" with a decimal comma). */
export const dollars = (n: number, T: PlanText = PLAN_TEXT_EN) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', T.decimal));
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
  extraSeat: number | null;
  /** Seat-based plans (extra seats sold): the most seats a checkout can ask for (included +
   *  max_extra_seats); null for plans without extra seats. */
  seatMax: number | null;
  /** Seats included in the plan (the checkout minimum of a seat-based plan). */
  seatMin: number | null;
  profiles: string;
  seats: string;
  /** No seat limit (the plan has unlimited seats). */
  seatsUnlimited: boolean;
  storage: string;
  profileCap: string;
  versions: string;
  highlights: string[];
};

export function view(p: ApiPlan, T: PlanText = PLAN_TEXT_EN): PlanView {
  const monthly = (p.monthly_cents ?? 0) / 100;
  // Per month when billed yearly, rounded to the cent (4200 a year -> 3.50).
  const annual = p.annual_cents ? Math.round(p.annual_cents / 12) / 100 : null;
  const extraSeat = p.extra_seat_cents ? p.extra_seat_cents / 100 : null;
  const unlimited = p.max_seats === null || p.max_seats === undefined;
  const n = unlimited ? '' : count(p.max_seats as number, T);
  const seats = unlimited ? T.unlimited : extraSeat ? fill(T.seatsIncluded, { n }) : n;
  const seatText = unlimited ? T.unlimitedSeats : fill(p.max_seats === 1 ? (extraSeat ? T.seatOneIncluded : T.seatOne) : (extraSeat ? T.seatManyIncluded : T.seatMany), { n });
  const third = extraSeat
    ? fill(T.extraSeats, { price: money(extraSeat, T) })
    : monthly === 0
      ? T.noLaunchLimits
      : fill(T.lastVersions, { n: count(p.versions, T) });
  return {
    id: p.id,
    name: p.name,
    monthly,
    annual,
    annualTotal: p.annual_cents ? p.annual_cents / 100 : null,
    extraSeat,
    seatMin: extraSeat && p.max_seats ? p.max_seats : null,
    seatMax: extraSeat && p.max_seats ? p.max_seats + (p.max_extra_seats ?? 0) : null,
    profiles: count(p.max_profiles, T),
    seats,
    seatsUnlimited: unlimited,
    storage: size(p.storage_bytes, T),
    profileCap: size(p.profile_cap_bytes, T),
    versions: count(p.versions, T),
    highlights: [fill(T.hProfiles, { n: count(p.max_profiles, T), seats: seatText }), fill(T.hStorage, { size: size(p.storage_bytes, T) }), third, T.everyFeature],
  };
}

/** Text of each [data-pv="<key>"] cell for a plan (pricing cards and comparison table). */
export function cells(v: PlanView, T: PlanText = PLAN_TEXT_EN): Record<string, string> {
  return {
    monthly: dollars(v.monthly, T),
    annual: dollars(v.annual ?? 0, T),
    monthlyCell: money(v.monthly, T),
    annualCell: money(v.annual ?? 0, T),
    monthlyNote: v.monthly === 0 ? T.freeNote : fill(T.monthlyNote, { price: money(v.annual ?? v.monthly, T) }),
    annualNote: v.monthly === 0 ? T.freeNote : v.annualTotal ? fill(T.annualNote, { price: money(v.annualTotal, T) }) : T.monthlyOnly,
    extraSeat: v.extraSeat ? fill(T.extraSeatCell, { price: money(v.extraSeat, T) }) : v.seatsUnlimited ? T.notNeeded : '—',
    profiles: v.profiles,
    seats: v.seats,
    storage: v.storage,
    profileCap: v.profileCap,
    versions: v.versions,
    h0: v.highlights[0],
    h1: v.highlights[1],
    h2: v.highlights[2],
    h3: v.highlights[3],
  };
}
