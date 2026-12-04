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

const nf = new Intl.NumberFormat('en-US');
export const count = (n: number) => nf.format(n);
/** Dollars: 5 → "5", 3.5 → "3.50". */
export const dollars = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));
/** Bytes → "200 MB", "2 GB" (binary units, as the app counts). */
export function size(b: number): string {
  const gb = b / 1024 ** 3;
  if (gb >= 1) return `${Number.isInteger(gb) ? gb : gb.toFixed(1)} GB`;
  return `${Math.round(b / 1024 ** 2)} MB`;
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
  storage: string;
  profileCap: string;
  versions: string;
  highlights: string[];
};

export function view(p: ApiPlan): PlanView {
  const monthly = (p.monthly_cents ?? 0) / 100;
  // Per month when billed yearly, rounded to the cent (4200 a year -> 3.50).
  const annual = p.annual_cents ? Math.round(p.annual_cents / 12) / 100 : null;
  const extraSeat = p.extra_seat_cents ? p.extra_seat_cents / 100 : null;
  const seats = p.max_seats === null || p.max_seats === undefined ? 'Unlimited' : extraSeat ? `${count(p.max_seats)} included` : count(p.max_seats);
  const seatText = p.max_seats === null || p.max_seats === undefined ? 'unlimited seats' : `${count(p.max_seats)} ${p.max_seats === 1 ? 'seat' : 'seats'}${extraSeat ? ' included' : ''}`;
  const third = extraSeat
    ? `Extra seats $${dollars(extraSeat)} a month each`
    : monthly === 0
      ? 'No daily launch limits'
      : `Last ${count(p.versions)} versions of every profile`;
  return {
    id: p.id,
    name: p.name,
    monthly,
    annual,
    annualTotal: p.annual_cents ? p.annual_cents / 100 : null,
    extraSeat,
    seatMin: extraSeat && p.max_seats ? p.max_seats : null,
    seatMax: extraSeat && p.max_seats ? p.max_seats + (p.max_extra_seats ?? 0) : null,
    profiles: count(p.max_profiles),
    seats,
    storage: size(p.storage_bytes),
    profileCap: size(p.profile_cap_bytes),
    versions: count(p.versions),
    highlights: [`${count(p.max_profiles)} profiles, ${seatText}`, `${size(p.storage_bytes)} encrypted sync storage`, third, 'Every feature included'],
  };
}

/** Text of each [data-pv="<key>"] cell for a plan (pricing cards and comparison table). */
export function cells(v: PlanView): Record<string, string> {
  return {
    monthly: dollars(v.monthly),
    annual: dollars(v.annual ?? 0),
    monthlyCell: `$${dollars(v.monthly)}`,
    annualCell: `$${dollars(v.annual ?? 0)}`,
    monthlyNote: v.monthly === 0 ? 'No card needed · free forever' : `Billed monthly · $${dollars(v.annual ?? v.monthly)} / month yearly`,
    annualNote: v.monthly === 0 ? 'No card needed · free forever' : v.annualTotal ? `Billed $${dollars(v.annualTotal)} once a year` : 'Billed monthly only',
    extraSeat: v.extraSeat ? `$${dollars(v.extraSeat)} / month each` : v.seats === 'Unlimited' ? 'Not needed' : '—',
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
