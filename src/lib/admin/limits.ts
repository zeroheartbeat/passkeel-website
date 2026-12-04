// Plan and limit fields for the admin Plans page and an account's limit overrides
// (GET/PATCH /v1/admin/plans, GET/PUT/DELETE /v1/admin/accounts/{id}/limits). The form shows
// friendly units (dollars, MB); the API takes cents and bytes.
import { h, num, bytes } from './ui';
import type { Field } from './ui';

export type Kind = 'text' | 'bool' | 'count' | 'dollars' | 'mb';
export interface Def {
  key: string;
  label: string;
  kind: Kind;
  /** For a plan: blank means null (e.g. unlimited seats). */
  blankNull?: string;
  hint?: string;
}

/** The limits a plan has and an account can override. */
export const LIMITS: Def[] = [
  { key: 'max_profiles', label: 'Profiles', kind: 'count' },
  { key: 'max_seats', label: 'Seats', kind: 'count', blankNull: 'unlimited', hint: 'Blank = unlimited.' },
  { key: 'storage_bytes', label: 'Sync storage (MB)', kind: 'mb', hint: '1 GB = 1024 MB.' },
  { key: 'profile_cap_bytes', label: 'Size limit per synced profile (MB)', kind: 'mb' },
  { key: 'versions', label: 'Earlier versions kept per profile', kind: 'count' },
  { key: 'max_run_profiles', label: 'Profiles at once in an automation run', kind: 'count' },
  { key: 'max_schedules', label: 'Schedules', kind: 'count' },
  { key: 'max_followers', label: 'Synchronizer followers', kind: 'count' },
  { key: 'kyc_required', label: 'Identity check (KYC) required', kind: 'bool' },
];

/** Everything editable on a plan. */
export const PLAN_FIELDS: Def[] = [
  { key: 'name', label: 'Name', kind: 'text' },
  { key: 'public', label: 'Public (listed and sold)', kind: 'bool' },
  { key: 'monthly_cents', label: 'Price billed monthly ($ / month)', kind: 'dollars' },
  { key: 'annual_cents', label: 'Price billed yearly ($ / month)', kind: 'dollars', blankNull: 'no yearly price', hint: 'Blank = no yearly option.' },
  { key: 'extra_seat_cents', label: 'Extra seat ($ / month)', kind: 'dollars', blankNull: 'no extra seats', hint: 'Blank = extra seats not sold.' },
  ...LIMITS,
];

/** API value → text shown in a table or a diff. */
export function show(d: Def, v: any): string {
  if (v === null || v === undefined || (d.key === 'extra_seat_cents' && v === 0)) return d.blankNull ?? '–';
  switch (d.kind) {
    case 'bool': return v ? 'yes' : 'no';
    case 'dollars': return `$${(v / 100).toFixed(v % 100 ? 2 : 0)}`;
    case 'mb': return bytes(v);
    case 'count': return num(v);
    default: return String(v);
  }
}

/** API value → form text. */
function toForm(d: Def, v: any): string {
  if (v === null || v === undefined) return '';
  switch (d.kind) {
    case 'bool': return v ? 'true' : 'false';
    case 'dollars': return (v / 100).toFixed(v % 100 ? 2 : 0);
    case 'mb': return String(Math.round(v / 1024 / 1024));
    default: return String(v);
  }
}

/** Form text → API value; throws a readable error. `blank` is what an empty field means. */
function fromForm(d: Def, s: string, blank: 'null' | 'keep'): any {
  if (s === '') {
    if (blank === 'null') return null;
    if (d.blankNull !== undefined) return null;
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
      const n = Number(s);
      if (!Number.isInteger(n) || n < 0) throw new Error(`${d.label}: enter a whole number, 0 or more.`);
      return d.kind === 'mb' ? n * 1024 * 1024 : n;
    }
  }
}

/** Dialog fields for these definitions. `nullable`: every field may be blank (an override). */
export function formFields(defs: Def[], cur: Record<string, any>, nullable: boolean, defaults?: Record<string, any>): Field[] {
  return defs.map((d) => {
    const placeholder = nullable && defaults ? `plan: ${show(d, defaults[d.key])}` : undefined;
    if (d.kind === 'bool') {
      const options = [
        ...(nullable ? [{ value: '', label: defaults ? `Plan default (${show(d, defaults[d.key])})` : 'Plan default' }] : []),
        { value: 'true', label: 'Yes' },
        { value: 'false', label: 'No' },
      ];
      return { name: d.key, label: d.label, type: 'select' as const, options, value: toForm(d, cur[d.key]) };
    }
    return {
      name: d.key,
      label: d.label,
      type: d.kind === 'text' ? ('text' as const) : ('text' as const),
      value: toForm(d, cur[d.key]),
      placeholder,
      hint: nullable ? undefined : d.hint,
    };
  });
}

/** Form values → API body. */
export function readForm(defs: Def[], values: Record<string, string>, nullable: boolean): Record<string, any> {
  const out: Record<string, any> = {};
  for (const d of defs) out[d.key] = fromForm(d, values[d.key] ?? '', nullable ? 'null' : 'keep');
  return out;
}

/** Is `after` a lower limit than `before`? (null on a limit = unlimited; a new override counts.) */
export function lowered(d: Def, before: any, after: any): boolean {
  if (d.kind !== 'count' && d.kind !== 'mb') return false;
  if (after === null || after === undefined) return false;
  if (before === null || before === undefined) return d.blankNull === 'unlimited';
  return after < before;
}

/** The changed fields, as a before → after table; `null` when nothing changed. */
export function diffTable(defs: Def[], before: Record<string, any>, after: Record<string, any>, showFn = show): { table: HTMLElement; anyLowered: boolean } | null {
  const rows = defs.filter((d) => (before[d.key] ?? null) !== (after[d.key] ?? null));
  if (!rows.length) return null;
  let anyLowered = false;
  const table = h('div', { class: 'adm-table-wrap' }, h('table', { class: 'adm-table' },
    h('thead', {}, h('tr', {}, h('th', {}, 'Field'), h('th', {}, 'Before'), h('th', {}, 'After'))),
    h('tbody', {}, ...rows.map((d) => {
      const low = lowered(d, before[d.key], after[d.key]);
      anyLowered ||= low;
      return h('tr', {}, h('td', {}, d.label), h('td', {}, showFn(d, before[d.key])),
        h('td', {}, h('strong', {}, showFn(d, after[d.key])), low ? ' ' : '', low ? h('span', { class: 'adm-badge adm-badge-warn' }, 'lower') : null));
    }))));
  return { table, anyLowered };
}
