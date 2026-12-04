// Small DOM helpers for the admin pages: no framework, no chart library.
import { ApiError, OFF, UNREACHABLE, apiBase } from './api';

type Child = Node | string | number | null | undefined | false;
type Attrs = Record<string, any>;

/** `h('a', {href: '/x', class: 'link'}, 'text')`. `on*` attributes become listeners. */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Attrs = {}, ...kids: Child[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else if (k === 'dataset') Object.assign(e.dataset, v);
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of kids.flat()) {
    if (c === null || c === undefined || c === false) continue;
    e.append(c instanceof Node ? c : String(c));
  }
  return e;
}

export function $(sel: string): HTMLElement {
  const e = document.querySelector<HTMLElement>(sel);
  if (!e) throw new Error(`missing ${sel}`);
  return e;
}

// ---- formatting ----

const nf = new Intl.NumberFormat('en');
export const num = (n: number | null | undefined) => (n === null || n === undefined ? '–' : nf.format(n));

export function bytes(n: number | null | undefined): string {
  if (n === null || n === undefined) return '–';
  if (n < 1024) return `${n} B`;
  const u = ['KB', 'MB', 'GB', 'TB'];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < u.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v < 10 ? v.toFixed(1) : Math.round(v)} ${u[i]}`;
}

/** Unix seconds → "3 Dec 2026, 14:05" (local time). */
export function date(t: number | null | undefined, withTime = true): string {
  if (!t) return '–';
  const d = new Date(t * 1000);
  return d.toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  });
}

/** Unix seconds → "5 min ago". */
export function ago(t: number | null | undefined): string {
  if (!t) return 'never';
  const s = Math.max(0, Date.now() / 1000 - t);
  if (s < 90) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400 * 2) return `${Math.round(s / 3600)} h ago`;
  if (s < 86400 * 60) return `${Math.round(s / 86400)} days ago`;
  return date(t, false);
}

export function badge(text: string, tone: 'ok' | 'bad' | 'warn' | 'muted' | 'brand' = 'muted'): HTMLElement {
  return h('span', { class: `adm-badge adm-badge-${tone}` }, text);
}

export function statusBadge(s: string): HTMLElement {
  return badge(s, s === 'active' ? 'ok' : s === 'suspended' ? 'bad' : s === 'deleting' ? 'warn' : 'muted');
}

// ---- toasts ----

export function toast(msg: string, kind: 'ok' | 'error' = 'ok'): void {
  let box = document.getElementById('adm-toasts');
  if (!box) {
    box = h('div', { id: 'adm-toasts', class: 'adm-toasts', 'aria-live': 'polite' });
    document.body.append(box);
  }
  const t = h('div', { class: `adm-toast adm-toast-${kind}`, role: kind === 'error' ? 'alert' : 'status' }, msg);
  box.append(t);
  setTimeout(() => t.remove(), kind === 'error' ? 8000 : 4000);
}

// ---- errors ----

/** A readable panel for an API error: off, unreachable, or the server's message. */
export function errorPanel(e: unknown): HTMLElement {
  if (e instanceof ApiError && e.code === OFF) {
    return h(
      'div',
      { class: 'adm-state adm-state-warn', 'data-state': 'off' },
      h('strong', {}, 'The admin API is off on this server.'),
      h('p', {}, 'Set PK_ADMIN_EMAILS on the server (DEPLOYMENT.md §16) and restart it.'),
    );
  }
  if (e instanceof ApiError && e.code === UNREACHABLE) {
    return h(
      'div',
      { class: 'adm-state adm-state-warn', 'data-state': 'unreachable' },
      h('strong', {}, 'The PassKeel API is not reachable.'),
      h('p', {}, `No answer from ${apiBase()}. Check your connection, or whether the server is up.`),
    );
  }
  const msg = e instanceof ApiError ? `${e.message} (${e.code})` : String((e as Error)?.message || e);
  return h('div', { class: 'adm-state adm-state-bad', 'data-state': 'error' }, h('strong', {}, 'Something went wrong.'), h('p', {}, msg));
}

export function errorText(e: unknown): string {
  if (e instanceof ApiError) return e.message;
  return String((e as Error)?.message || e);
}

export function loading(text = 'Loading…'): HTMLElement {
  return h('div', { class: 'adm-state', 'data-state': 'loading' }, text);
}

// ---- confirm dialog with fields ----

export interface Field {
  name: string;
  label: string;
  type?: 'text' | 'textarea' | 'number' | 'select';
  required?: boolean;
  placeholder?: string;
  value?: string;
  options?: { value: string; label: string }[];
  hint?: string;
  min?: number;
  max?: number;
}

export interface ConfirmOpts {
  title: string;
  body?: string | Node;
  confirm: string;
  danger?: boolean;
  fields?: Field[];
  /** Runs on confirm; an error keeps the dialog open and shows it. */
  run: (values: Record<string, string>) => Promise<void>;
}

/** A modal dialog: fields, Cancel and the action. Resolves true once `run` succeeded. */
export function confirmAction(o: ConfirmOpts): Promise<boolean> {
  return new Promise((resolve) => {
    const err = h('p', { class: 'adm-dlg-err', role: 'alert', hidden: true });
    const inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> = {};
    const fields = (o.fields || []).map((f) => {
      const id = `dlg-${f.name}`;
      let input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
      if (f.type === 'textarea') input = h('textarea', { id, name: f.name, rows: 3, placeholder: f.placeholder, required: f.required });
      else if (f.type === 'select')
        input = h('select', { id, name: f.name, required: f.required }, ...(f.options || []).map((op) => h('option', { value: op.value }, op.label)));
      else input = h('input', { id, name: f.name, type: f.type || 'text', placeholder: f.placeholder, required: f.required, min: f.min, max: f.max });
      if (f.value !== undefined) input.value = f.value;
      inputs[f.name] = input;
      return h(
        'label',
        { class: 'adm-field', for: id },
        h('span', {}, f.label, f.required ? h('span', { class: 'adm-req', 'aria-hidden': 'true' }, ' *') : ''),
        input,
        f.hint ? h('small', {}, f.hint) : null,
      );
    });
    const ok = h('button', { type: 'submit', class: `btn btn-sm ${o.danger ? 'adm-btn-danger' : 'btn-primary'}` }, o.confirm);
    const cancel = h('button', { type: 'button', class: 'btn btn-sm btn-outline' }, 'Cancel');
    const form = h(
      'form',
      { method: 'dialog', class: 'adm-dlg-form', novalidate: true },
      h('h2', {}, o.title),
      o.body ? (typeof o.body === 'string' ? h('p', {}, o.body) : o.body) : null,
      ...fields,
      err,
      h('div', { class: 'adm-dlg-actions' }, cancel, ok),
    );
    const dlg = h('dialog', { class: 'adm-dlg', 'aria-label': o.title }, form);
    document.body.append(dlg);
    const close = (v: boolean) => {
      dlg.close();
      dlg.remove();
      resolve(v);
    };
    cancel.addEventListener('click', () => close(false));
    dlg.addEventListener('cancel', (e) => {
      e.preventDefault();
      close(false);
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const values: Record<string, string> = {};
      for (const [k, i] of Object.entries(inputs)) values[k] = i.value.trim();
      for (const f of o.fields || []) {
        if (f.required && !values[f.name]) {
          err.textContent = `${f.label} is required.`;
          err.hidden = false;
          inputs[f.name].focus();
          return;
        }
      }
      ok.disabled = true;
      cancel.disabled = true;
      ok.textContent = 'Working…';
      try {
        await o.run(values);
        close(true);
      } catch (x) {
        err.textContent = errorText(x);
        err.hidden = false;
        ok.disabled = false;
        cancel.disabled = false;
        ok.textContent = o.confirm;
      }
    });
    dlg.showModal();
    (Object.values(inputs)[0] || ok).focus();
  });
}

// ---- charts (SVG, no library) ----

/** Vertical bars, one per day, with a light grid and labels at the ends. */
export function barChart(points: { label: string; value: number }[], opts: { height?: number; title: string }): SVGSVGElement {
  const W = 600;
  const H = opts.height || 160;
  const pad = { l: 28, r: 6, t: 10, b: 22 };
  const max = Math.max(1, ...points.map((p) => p.value));
  const step = (W - pad.l - pad.r) / Math.max(1, points.length);
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', opts.title);
  svg.classList.add('adm-chart');
  const el = (tag: string, a: Record<string, string | number>, text?: string) => {
    const e = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(a)) e.setAttribute(k, String(v));
    if (text !== undefined) e.textContent = text;
    svg.append(e);
    return e;
  };
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - v / max);
  for (const g of [0, Math.ceil(max / 2), max]) {
    el('line', { x1: pad.l, x2: W - pad.r, y1: y(g), y2: y(g), class: 'adm-chart-grid' });
    el('text', { x: pad.l - 6, y: y(g) + 4, 'text-anchor': 'end', class: 'adm-chart-axis' }, String(g));
  }
  points.forEach((p, i) => {
    const bh = (H - pad.t - pad.b) * (p.value / max);
    const r = el('rect', {
      x: pad.l + i * step + step * 0.15,
      y: H - pad.b - bh,
      width: Math.max(1, step * 0.7),
      height: Math.max(p.value > 0 ? 1 : 0, bh),
      rx: 2,
      class: 'adm-chart-bar',
    });
    const t = document.createElementNS(ns, 'title');
    t.textContent = `${p.label}: ${p.value}`;
    r.append(t);
  });
  if (points.length) {
    el('text', { x: pad.l, y: H - 6, class: 'adm-chart-axis' }, points[0].label);
    el('text', { x: W - pad.r, y: H - 6, 'text-anchor': 'end', class: 'adm-chart-axis' }, points[points.length - 1].label);
  }
  return svg;
}

/** Horizontal bars with a value: one row per item (CSS widths). */
export function hbars(rows: { label: string; value: number; text?: string }[]): HTMLElement {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return h(
    'div',
    { class: 'adm-hbars' },
    ...rows.map((r) =>
      h(
        'div',
        { class: 'adm-hbar' },
        h('span', { class: 'adm-hbar-label' }, r.label),
        h('span', { class: 'adm-hbar-track' }, h('span', { class: 'adm-hbar-fill', style: `width:${(100 * r.value) / max}%` })),
        h('span', { class: 'adm-hbar-value' }, r.text ?? num(r.value)),
      ),
    ),
  );
}

// ---- tables with search, sort and paging ----

export interface Column<T> {
  key: string;
  label: string;
  /** The API's `sort` key; absent = not sortable. */
  sort?: string;
  align?: 'right';
  render?: (row: T) => Child;
}

export interface TableOpts<T> {
  mount: HTMLElement;
  columns: Column<T>[];
  /** Loads a page: `params` are q, sort, dir, page, per and the filters. */
  load: (params: URLSearchParams) => Promise<{ items: T[]; total: number; page: number; per: number }>;
  search?: string;
  filters?: { name: string; label: string; options: { value: string; label: string }[] }[];
  defaultSort?: string;
  per?: number;
  empty?: string;
  rowHref?: (row: T) => string | null;
  /** Keep the state in the page's URL (back button, shareable). */
  urlState?: boolean;
}

/** A table whose state is q/sort/dir/page/filters; loads from the API on each change. */
export function dataTable<T extends Record<string, any>>(o: TableOpts<T>): { reload: () => Promise<void> } {
  const url = new URL(location.href);
  const st: Record<string, string> = {
    q: (o.urlState && url.searchParams.get('q')) || '',
    sort: (o.urlState && url.searchParams.get('sort')) || o.defaultSort || '',
    dir: (o.urlState && url.searchParams.get('dir')) || 'desc',
    page: (o.urlState && url.searchParams.get('page')) || '1',
  };
  for (const f of o.filters || []) st[f.name] = (o.urlState && url.searchParams.get(f.name)) || '';
  const per = o.per || 25;

  const search = o.search
    ? h('input', { type: 'search', class: 'adm-input', placeholder: o.search, value: st.q, 'aria-label': o.search })
    : null;
  const filters = (o.filters || []).map((f) => {
    const s = h(
      'select',
      { class: 'adm-input', 'aria-label': f.label, name: f.name },
      h('option', { value: '' }, `${f.label}: all`),
      ...f.options.map((op) => h('option', { value: op.value }, op.label)),
    );
    s.value = st[f.name];
    s.addEventListener('change', () => {
      st[f.name] = s.value;
      st.page = '1';
      void reload();
    });
    return s;
  });
  const info = h('span', { class: 'adm-muted' });
  const body = h('tbody');
  const head = h('thead');
  const pager = h('div', { class: 'adm-pager' });
  const status = h('div');
  o.mount.replaceChildren(
    h('div', { class: 'adm-toolbar' }, search, ...filters, h('span', { class: 'flex-1' }), info),
    status,
    h('div', { class: 'adm-table-wrap' }, h('table', { class: 'adm-table' }, head, body)),
    pager,
  );

  const drawHead = () => {
    head.replaceChildren(
      h(
        'tr',
        {},
        ...o.columns.map((c) => {
          if (!c.sort) return h('th', { class: c.align === 'right' ? 'text-right' : '' }, c.label);
          const active = st.sort === c.sort;
          const btn = h(
            'button',
            { type: 'button', class: 'adm-sort', 'aria-label': `Sort by ${c.label}` },
            c.label,
            h('span', { 'aria-hidden': 'true', class: active ? 'adm-sort-on' : 'adm-sort-off' }, active ? (st.dir === 'asc' ? '▲' : '▼') : '↕'),
          );
          btn.addEventListener('click', () => {
            if (st.sort === c.sort) st.dir = st.dir === 'asc' ? 'desc' : 'asc';
            else {
              st.sort = c.sort!;
              st.dir = ['email', 'name', 'owner', 'plan', 'status'].includes(c.sort!) ? 'asc' : 'desc';
            }
            st.page = '1';
            void reload();
          });
          return h(
            'th',
            { class: c.align === 'right' ? 'text-right' : '', 'aria-sort': active ? (st.dir === 'asc' ? 'ascending' : 'descending') : 'none' },
            btn,
          );
        }),
      ),
    );
  };

  let seq = 0;
  async function reload(): Promise<void> {
    drawHead();
    const my = ++seq;
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(st)) if (v) params.set(k, v);
    params.set('per', String(per));
    if (o.urlState) {
      const u = new URL(location.href);
      for (const k of Object.keys(st)) {
        if (st[k] && !(k === 'page' && st[k] === '1')) u.searchParams.set(k, st[k]);
        else u.searchParams.delete(k);
      }
      history.replaceState(null, '', u);
    }
    status.replaceChildren();
    body.style.opacity = '0.5';
    try {
      const r = await o.load(params);
      if (my !== seq) return;
      body.style.opacity = '';
      info.textContent = `${num(r.total)} ${r.total === 1 ? 'row' : 'rows'}`;
      if (!r.items.length) {
        body.replaceChildren(h('tr', {}, h('td', { colspan: o.columns.length, class: 'adm-empty' }, o.empty || 'Nothing here.')));
      } else {
        body.replaceChildren(
          ...r.items.map((row) => {
            const href = o.rowHref?.(row);
            const tr = h(
              'tr',
              { class: href ? 'adm-row-link' : '' },
              ...o.columns.map((c) => {
                const v = c.render ? c.render(row) : row[c.key];
                return h('td', { class: c.align === 'right' ? 'text-right tabular-nums' : '' }, v as Child);
              }),
            );
            if (href) {
              tr.addEventListener('click', (e) => {
                if ((e.target as HTMLElement).closest('a,button')) return;
                location.href = href;
              });
            }
            return tr;
          }),
        );
      }
      const pages = Math.max(1, Math.ceil(r.total / r.per));
      const page = r.page;
      const prev = h('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: page <= 1 }, '‹ Previous');
      const next = h('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: page >= pages }, 'Next ›');
      prev.addEventListener('click', () => {
        st.page = String(page - 1);
        void reload();
      });
      next.addEventListener('click', () => {
        st.page = String(page + 1);
        void reload();
      });
      pager.replaceChildren(prev, h('span', { class: 'adm-muted' }, `Page ${page} of ${pages}`), next);
    } catch (e) {
      if (my !== seq) return;
      body.style.opacity = '';
      body.replaceChildren();
      pager.replaceChildren();
      status.replaceChildren(errorPanel(e));
    }
  }

  if (search) {
    let t: ReturnType<typeof setTimeout> | undefined;
    search.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        st.q = search.value.trim();
        st.page = '1';
        void reload();
      }, 250);
    });
  }
  void reload();
  return { reload };
}

// ---- money (passkeel-dev D580) ----

/** `$0.50` for US dollars, `0.50 EUR` otherwise; amounts are minor units (cents). */
export function money(minor: number | null | undefined, currency?: string | null): string {
  if (minor === null || minor === undefined) return '—';
  const c = (currency || 'USD').toUpperCase();
  const s = `${minor < 0 ? '-' : ''}${(Math.abs(minor) / 100).toFixed(2)}`;
  return c === 'USD' ? s.replace(/^(-?)/, '$1$') : `${s} ${c}`;
}

/** What one stored order charged: the total, with "net + tax" when Polar reported tax. */
export function paidText(o: any): string {
  if (!o) return '—';
  const total = money(o.totalAmount, o.currency);
  if (o.source === 'audit') return `${total} (total only)`;
  return o.taxAmount ? `${total} (${money(o.netAmount, o.currency)} + ${money(o.taxAmount, o.currency)} tax)` : total;
}

/** The subscription's list price, e.g. `$42.00 / year`. */
export function listPriceText(p: any): string {
  return p ? `${money(p.amount, p.currency)} / ${p.interval === 'year' ? 'year' : 'month'}` : '—';
}

/** The discount of the latest order (code or name, amount off), or the subscription's. */
export function discountText(o: any, snapshotDiscount?: string | null, snapshotDiscountId?: string | null): string {
  const name = o?.discountCode || o?.discountName || snapshotDiscount;
  const off = o?.discountAmount ? ` (−${money(o.discountAmount, o.currency)})` : '';
  if (name) return `${name}${off}`;
  if (o?.discountAmount) return `discount${off}`;
  return snapshotDiscountId ? `discount ${snapshotDiscountId.slice(0, 8)}…` : '';
}

/** Orders so far: `2 orders · $46.70 paid` (and refunded, per currency). */
export function ordersText(x: any): string {
  if (!x || !x.count) return '—';
  const t = (x.totals || []).map((c: any) => `${money(c.paid, c.currency)} paid${c.refunded ? `, ${money(c.refunded, c.currency)} refunded` : ''}`).join(' · ');
  return `${x.count} ${x.count === 1 ? 'order' : 'orders'} · ${t}`;
}
