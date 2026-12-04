// Plan and limit fields for the admin Plans page and an account's limit overrides
// (passkeel-dev server/src/plans.rs, D556): GET /v1/admin/plans, PATCH /v1/admin/plans/{id},
// GET/PUT/DELETE /v1/admin/accounts/{id}/limits. Keys are the API's camelCase. The form shows
// friendly units (dollars, MB); the API takes cents and bytes.
import { h, num, bytes } from './ui';
import type { Field } from './ui';

export type Kind = 'text' | 'bool' | 'count' | 'dollars' | 'mb' | 'seats';
export interface Def {
  key: string;
  label: string;
  kind: Kind;
  /** On a plan, a blank field means null and is shown as this text (e.g. "unlimited"). */
  blankNull?: string;
  hint?: string;
  /** Lowest value the server accepts. */
  min?: number;
}

/** The limits an account can override (PUT /v1/admin/accounts/{id}/limits). */
export const LIMITS: Def[] = [
  { key: 'maxProfiles', label: 'Profiles', kind: 'count', min: 1 },
  { key: 'maxSeats', label: 'Seats', kind: 'seats', blankNull: 'unlimited', hint: 'Blank = unlimited.', min: 1 },
  { key: 'storageBytes', label: 'Sync storage (MB)', kind: 'mb', hint: '1 GB = 1024 MB.' },
  { key: 'profileCapBytes', label: 'Size limit per synced profile (MB)', kind: 'mb' },
  { key: 'versions', label: 'Earlier versions kept per profile', kind: 'count', min: 1 },
  { key: 'maxRunProfiles', label: 'Profiles at once in an automation run', kind: 'count', min: 1 },
  { key: 'maxSchedules', label: 'Schedules', kind: 'count' },
  { key: 'maxFollowers', label: 'Synchronizer followers', kind: 'count', min: 1 },
  { key: 'outsideSharing', label: 'Sharing outside the workspace', kind: 'bool' },
];

/** Everything editable on a plan (PATCH /v1/admin/plans/{id}). */
export const PLAN_FIELDS: Def[] = [
  { key: 'name', label: 'Name', kind: 'text' },
  { key: 'public', label: 'Public (listed on the pricing page)', kind: 'bool' },
  { key: 'monthlyCents', label: 'Price billed monthly ($ a month)', kind: 'dollars', blankNull: 'not sold', hint: 'Blank = not sold monthly (Free).' },
  { key: 'annualCents', label: 'Price billed yearly ($ a year)', kind: 'dollars', blankNull: 'not sold', hint: 'The whole year, e.g. 42 for $3.50 a month. Blank = no yearly option.' },
  { key: 'extraSeatCents', label: 'Extra seat ($ a month)', kind: 'dollars', blankNull: 'not sold', hint: 'Blank = extra seats not sold.' },
  { key: 'maxExtraSeats', label: 'Most extra seats one account can buy', kind: 'count' },
  ...LIMITS,
  { key: 'kycRequired', label: 'Identity check (KYC) required', kind: 'bool' },
];

/** API value → text shown in a table or a diff. */
export function show(d: Def, v: any): string {
  if (v === null || v === undefined) return d.blankNull ?? '–';
  if (v === 'unlimited') return 'unlimited';
  switch (d.kind) {
    case 'bool': return v ? 'yes' : 'no';
    case 'dollars': return `$${(v / 100).toFixed(v % 100 ? 2 : 0)}`;
    case 'mb': return bytes(v);
    case 'count': case 'seats': return num(v);
    default: return String(v);
  }
}

/** API value → form text. */
function toForm(d: Def, v: any): string {
  if (v === null || v === undefined) return '';
  if (v === 'unlimited') return 'unlimited';
  switch (d.kind) {
    case 'bool': return v ? 'true' : 'false';
    case 'dollars': return (v / 100).toFixed(v % 100 ? 2 : 0);
    case 'mb': return String(Math.round(v / 1024 / 1024));
    default: return String(v);
  }
}

/** Form text → API value; throws a readable error. `override`: blank = the plan's value (null). */
function fromForm(d: Def, s: string, override: boolean): any {
  if (s === '') {
    if (override || d.blankNull !== undefined) return null;
    throw new Error(`${d.label} can't be empty.`);
  }
  switch (d.kind) {
    case 'text': return s;
    case 'bool': return s === 'true';
    case 'dollars': {
      const n = Number(s);
      if (!Number.isFinite(n) || n < 0) throw new Error(`${d.label}: enter an amount like 15 or 3.50.`);
      return Math.round(n * 100);
    }
    default: {
      if (d.kind === 'seats' && override && /^unlimited$/i.test(s)) return 'unlimited';
      const n = Number(s);
      const min = d.min ?? 0;
      if (!Number.isInteger(n) || n < min) throw new Error(`${d.label}: enter a whole number, ${min} or more${d.kind === 'seats' && override ? ', or "unlimited"' : ''}.`);
      return d.kind === 'mb' ? n * 1024 * 1024 : n;
    }
  }
}

/** Dialog fields. `defaults` (an override's plan values) become placeholders and the bool "plan" option. */
export function formFields(defs: Def[], cur: Record<string, any>, override: boolean, defaults?: Record<string, any>): Field[] {
  return defs.map((d) => {
    const dv = defaults ? show(d, defaults[d.key]) : '';
    if (d.kind === 'bool') {
      const options = [
        ...(override ? [{ value: '', label: defaults ? `Plan's value (${dv})` : "Plan's value" }] : []),
        { value: 'true', label: 'Yes' },
        { value: 'false', label: 'No' },
      ];
      return { name: d.key, label: d.label, type: 'select' as const, options, value: toForm(d, cur[d.key]) };
    }
    return {
      name: d.key,
      label: d.label,
      type: 'text' as const,
      value: toForm(d, cur[d.key]),
      placeholder: override && defaults ? `plan: ${dv}` : undefined,
      hint: override ? (d.kind === 'seats' ? 'A number, or "unlimited".' : undefined) : d.hint,
    };
  });
}

/** Form values → API body (every field; null where blank). */
export function readForm(defs: Def[], values: Record<string, string>, override: boolean): Record<string, any> {
  const out: Record<string, any> = {};
  for (const d of defs) out[d.key] = fromForm(d, values[d.key] ?? '', override);
  return out;
}

const big = (v: any) => (v === 'unlimited' ? Infinity : v);

/** Is `after` a lower limit than `before`? (Unlimited is highest; on an override, null = the plan's value.) */
export function lowered(d: Def, before: any, after: any, planValue?: any): boolean {
  if (d.kind !== 'count' && d.kind !== 'mb' && d.kind !== 'seats') return false;
  const unl = d.kind === 'seats' && planValue === undefined ? Infinity : undefined; // a plan's null seats = unlimited
  const b = before ?? (planValue !== undefined ? planValue ?? Infinity : unl);
  const a = after ?? (planValue !== undefined ? planValue ?? Infinity : unl);
  if (a === undefined || b === undefined) return false;
  return big(a) < big(b);
}

/** The changed fields, as a before → after table; `null` when nothing changed. */
export function diffTable(defs: Def[], before: Record<string, any>, after: Record<string, any>, showFn = show, plan?: Record<string, any>): { table: HTMLElement; anyLowered: boolean } | null {
  const rows = defs.filter((d) => (before[d.key] ?? null) !== (after[d.key] ?? null));
  if (!rows.length) return null;
  let anyLowered = false;
  const table = h('div', { class: 'adm-table-wrap' }, h('table', { class: 'adm-table' },
    h('thead', {}, h('tr', {}, h('th', {}, 'Field'), h('th', {}, 'Before'), h('th', {}, 'After'))),
    h('tbody', {}, ...rows.map((d) => {
      const low = lowered(d, before[d.key], after[d.key], plan ? plan[d.key] : undefined);
      anyLowered ||= low;
      return h('tr', {}, h('td', {}, d.label), h('td', {}, showFn(d, before[d.key])),
        h('td', {}, h('strong', {}, showFn(d, after[d.key])), low ? ' ' : '', low ? h('span', { class: 'adm-badge adm-badge-warn' }, 'lower') : null));
    }))));
  return { table, anyLowered };
}
