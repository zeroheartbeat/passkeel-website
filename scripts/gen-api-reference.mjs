// Generates the Local API endpoint reference (src/content/docs/reference/api.md) from src/data/openapi.json.
//
//   1. Copy the current spec from the app repo:  passkeel-dev/crates/pk-api/openapi.json -> src/data/openapi.json
//   2. node scripts/gen-api-reference.mjs
//   3. Commit both files.
//
// The spec's descriptions are written for developers of PassKeel itself; scrub() removes internal
// cross-references (requirement and decision numbers, design-document sections) so the public page reads cleanly.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const root = new URL('..', import.meta.url);
const spec = JSON.parse(readFileSync(new URL('src/data/openapi.json', root), 'utf8'));
const OUT = new URL('src/content/docs/reference/api.md', root);

const TAGS = [
  ['profiles', 'Profiles', 'Create, find, change, open and close profiles; cookies, logs, PIN locks and live status.'],
  ['groups and templates', 'Groups, templates and trash', 'Organise profiles, create many from a template, and empty the trash.'],
  ['proxies', 'Proxies and location', 'The proxy library, checks and the exit-IP location database.'],
  ['extensions and policies', 'Extensions and policies', 'The extension library and per-profile, group or template assignments.'],
  ['automation', 'Automation: recorder, runs and schedules', 'Record steps, run them across profiles, schedule runs and read their logs.'],
  ['window synchronizer', 'Window synchronizer', 'Mirror one window\'s input to others.'],
  ['windows', 'Windows', 'Monitors, and arranging the windows of open profiles.'],
  ['cloud sync', 'Account and cloud sync', 'Sign-in, two-step sign-in, devices and sessions, per-profile sync, versions and hand-over.'],
  ['teams and sharing', 'Teams and sharing', 'Workspaces, members, invitations, shares and transfers.'],
  ['migration import', 'Import from other apps', 'Preview and run an import of profiles exported from another app or a spreadsheet.'],
  ['settings and engine', 'Fingerprint settings and engine', 'Generate and validate settings documents; engine and GPU facts.'],
  ['engines', 'Engines', 'Installed Keel Engine versions and updates.'],
  ['licence and audit', 'Plan, licence and audit', 'Your plan and its limits, the acceptable use policy, and the local security log.'],
  ['updates and support', 'Updates, support and privacy', 'App updates, support bundles, first-run state and anonymous usage statistics.'],
  ['agent', 'Service, API keys and events', 'The background service itself, API keys, the event stream and diagnostics.'],
];

function scrub(t = '') {
  let s = String(t);
  s = s.replace(/\(trial 6-9 locks or hidden profiles and no PIN yet\)/g, '(locked or hidden profiles from an earlier version and no PIN yet)');
  s = s.replace(/\bD\d+-D\d+\b/g, '');
  s = s.replace(/\bPK-\d+\.\d+-\d+\.\d+\b/g, '');
  s = s.replace(/\benforced by the member's agent\b/g, "enforced by the member's PassKeel app");
  s = s.replace(/`agent`: PassKeel's own memory/g, "`agent`: the PassKeel service's own memory");
  s = s.replace(/\bper agent start\b/g, 'per start of the PassKeel service');
  s = s.replace(/logs \(agent, updater/g, 'logs (service, updater');
  s = s.replace(/(?:docs\/)?\b[A-Z_]+\.md(?:\s*(?:§\s*[\d.]+|D\d+))?/g, '');
  s = s.replace(/\b(?:PK|KE)-\d+(?:\.\d+)*[a-z]?(?:\.x)?\b/g, '');
  s = s.replace(/-\d+\.\d+[a-z]?\b/g, ''); // a bare range like "-8.9" left from "PK-8.8-8.9"
  s = s.replace(/\bD\d{1,3}[a-z]?\b/g, '');
  s = s.replace(/\s*\(Keel protocol [\d.]+ input capture and replay; followers on older engines get the CDP `Input\.dispatch\*` fallback\)/g, ' (through the engine\'s native input capture and replay)');
  s = s.replace(/\bwhen the server is older than D\d+ \(/g, 'when the server is older (');
  s = s.replace(/^\s*-\s*\.\s*/g, '');
  s = s.replace(/\(\s*\.x\s*[;,]?\s*\)/g, '');
  s = s.replace(/\(\s*-\s*(?:,\s*-\s*)*\)/g, '');
  s = s.replace(/\(\s*-\s*\)/g, '');
  s = s.replace(/\bKeel\.([a-zA-Z]+)\b/g, 'the engine');
  s = s.replace(/a trial 6 profile's own password/g, "a profile's own password (from an earlier version)");
  s = s.replace(/a trial 6 profile with its own password/g, 'a profile that has its own password (from an earlier version)');
  s = s.replace(/\(or a trial 6 password\)/g, "(or a profile's older own password)");
  s = s.replace(/\btrial \d+\s*/g, '');
  s = s.replace(/\bthe agent's\b/g, "PassKeel's");
  s = s.replace(/\bThe agent's\b/g, "PassKeel's");
  s = s.replace(/\bthe agent\b/g, 'the PassKeel service');
  s = s.replace(/\bThe agent\b/g, 'The PassKeel service');
  s = s.replace(/^Agent\b/, 'Service');
  s = s.replace(/\bservice log\b/g, 'service log');
  s = s.replace(/\(?\bpk-sync's\b\)?/g, "PassKeel's");
  // Tidy what the removals leave behind.
  for (let k = 0; k < 4; k++) {
    s = s
      .replace(/\(\s*(?:[,;:/]|and|see|per|cf\.?)?\s*\)/g, '')
      .replace(/\(\s*[,;:]\s*/g, '(')
      .replace(/\s*[,;]\s*\)/g, ')')
      .replace(/(?:,\s*){2,}/g, ', ')
      .replace(/^\s*[,;:.-]\s*/g, '')
      .replace(/\(\s*[-–]\s*\)/g, '')
      .replace(/\s+([,;:.)])/g, '$1')
      .replace(/:\s*:/g, ':')
      .replace(/\s{2,}/g, ' ');
  }
  return s.trim();
}

const typeOf = (sc = {}) => {
  if (sc.$ref) return sc.$ref.split('/').pop();
  if (sc.enum) return sc.enum.map((v) => JSON.stringify(v)).join(' | ');
  const t = Array.isArray(sc.type) ? sc.type.join(' or ') : sc.type || 'any';
  if (t === 'array' && sc.items) return `array of ${typeOf(sc.items)}`;
  return t;
};

function example(sc, name = '', depth = 0) {
  if (!sc || depth > 3) return null;
  if (sc.$ref) return example(spec.components.schemas[sc.$ref.split('/').pop()], name, depth + 1);
  if (sc.enum) return sc.enum[0];
  const t = Array.isArray(sc.type) ? sc.type.find((x) => x !== 'null') : sc.type;
  if (t === 'object' || sc.properties) {
    if (!sc.properties) return {};
    const o = {};
    for (const [k, v] of Object.entries(sc.properties)) o[k] = example(v, k, depth + 1);
    return o;
  }
  if (t === 'array') return sc.items ? [example(sc.items, name, depth + 1)].filter((x) => x !== null) : [];
  if (t === 'integer' || t === 'number') return 0;
  if (t === 'boolean') return false;
  if (t === 'string') return /id$/i.test(name) ? `<${name}>` : `<${name || 'text'}>`;
  return null;
}

function requestExample(sc) {
  if (!sc) return null;
  if (sc.$ref) sc = spec.components.schemas[sc.$ref.split('/').pop()];
  if (!sc.properties) return {};
  const req = sc.required || [];
  const o = {};
  for (const [k, v] of Object.entries(sc.properties)) if (req.includes(k)) o[k] = example(v, k, 1);
  return o;
}

const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n+/g, ' ');
const BASE = 'http://127.0.0.1:50325';

const byTag = new Map(TAGS.map(([t]) => [t, []]));
for (const [path, item] of Object.entries(spec.paths)) {
  for (const [method, op] of Object.entries(item)) {
    if (!op || typeof op !== 'object' || !op.responses) continue;
    const tag = (op.tags || ['agent'])[0];
    if (!byTag.has(tag)) byTag.set(tag, []);
    byTag.get(tag).push({ path, method: method.toUpperCase(), op });
  }
}

let count = 0;
const out = [];
out.push(`---
title: Local API endpoint reference
nav: Endpoint reference
slug: reference/api
description: Every endpoint of PassKeel's local API, grouped by area, with parameters, request bodies and example calls.
keywords: openapi endpoints rest http reference curl json x-api-key bearer
---

{/* GENERATED by scripts/gen-api-reference.mjs from src/data/openapi.json. Do not edit by hand. */}

This page lists every endpoint of the [local API](/docs/local-api), generated from the API's own OpenAPI description (version ${spec.info.version}). For the concepts (finding the port, API keys, errors, events and automation connections), read the [Local API guide](/docs/local-api) first.

- **Base URL:** \`${BASE}\` (change the port in Settings; \`GET /v1/config\` returns it).
- **Authentication:** every endpoint needs an API key, sent as \`X-Api-Key: <key>\` or \`Authorization: Bearer <key>\`. A missing or wrong key answers \`401\`, which is not repeated below.
- **Errors** answer \`{"error": {"code": "...", "message": "..."}}\`; the codes each endpoint can return are listed under it.
- **The live description** of your installed version is at \`${BASE}/openapi.json\`. If it differs from this page, the live one is right for your version.

In the examples, \`$KEY\` is your API key and \`<id>\` stands for an identifier you got from a list call.
`);

for (const [tag, title, blurb] of TAGS) {
  const ops = byTag.get(tag) || [];
  if (!ops.length) continue;
  out.push(`\n## ${title}\n\n${blurb}\n`);
  out.push('| Method | Path | What it does |\n|---|---|---|');
  for (const { path, method, op } of ops) out.push(`| \`${method}\` | \`${path}\` | ${esc(scrub(op.summary))} |`);
  for (const { path, method, op } of ops) {
    count++;
    out.push(`\n### ${method} ${path}\n`);
    const sum = scrub(op.summary);
    out.push(`**${sum}${/[?.!]$/.test(sum) ? '' : '.'}**${op.description ? ' ' + scrub(op.description) : ''}\n`);
    const params = op.parameters || [];
    if (params.length) {
      out.push('| Parameter | In | Type | Description |\n|---|---|---|---|');
      for (const p of params) out.push(`| \`${p.name}\`${p.required ? ' (required)' : ''} | ${p.in} | ${esc(typeOf(p.schema))} | ${esc(scrub(p.description === 'identifier' ? 'Identifier' : p.description || ''))} |`);
      out.push('');
    }
    let body = null;
    const rb = op.requestBody?.content?.['application/json']?.schema;
    if (rb) {
      const sc = rb.$ref ? spec.components.schemas[rb.$ref.split('/').pop()] : rb;
      if (sc.properties && Object.keys(sc.properties).length) {
        out.push(`Request body (JSON${op.requestBody.required ? '' : ', optional'}):\n`);
        out.push('| Field | Type | Description |\n|---|---|---|');
        for (const [k, v] of Object.entries(sc.properties)) {
          out.push(`| \`${k}\`${(sc.required || []).includes(k) ? ' (required)' : ''} | ${esc(typeOf(v))} | ${esc(scrub(v.description || ''))} |`);
        }
        out.push('');
      } else if (op.requestBody) {
        out.push(`Request body: JSON${op.requestBody.required ? '' : ' (optional)'}. ${sc.description ? scrub(sc.description) : ''}\n`);
      }
      body = requestExample(rb);
    } else if (op.requestBody) {
      const ct = Object.keys(op.requestBody.content || {})[0];
      if (ct) out.push(`Request body: \`${ct}\`.\n`);
    }
    // Example call.
    const url = BASE + path.replace(/\{(\w+)\}/g, (_m, n) => `<${n}>`);
    const lines = [`curl${method === 'GET' ? '' : ` -X ${method}`} -H "X-Api-Key: $KEY" \\`];
    if (body && Object.keys(body).length) {
      lines.push(`  -H "Content-Type: application/json" -d '${JSON.stringify(body)}' \\`);
    }
    lines.push(`  "${url}"`);
    if (path === '/v1/events') {
      out.push('This is a WebSocket. Connect to `ws://127.0.0.1:50325/v1/events?key=<api key>`; each message is one JSON event.\n');
    } else {
      out.push('```bash\n' + lines.join('\n') + '\n```\n');
    }
    // Responses.
    const res = Object.entries(op.responses).filter(([code]) => code !== '401');
    if (res.length) {
      out.push('Responses:\n');
      for (const [code, r] of res) {
        const d = scrub(r.description || '');
        out.push(`- \`${code}\`${d && d !== 'OK' ? `: ${d}` : ' OK'}`);
      }
      out.push('');
      const ok = op.responses['200'] || op.responses['201'];
      const sc = ok?.content?.['application/json']?.schema;
      if (sc && (sc.properties || sc.$ref || sc.items)) {
        const ex = example(sc);
        if (ex && JSON.stringify(ex) !== '{}') out.push('Response shape (example values):\n\n```json\n' + JSON.stringify(ex, null, 2) + '\n```\n');
      }
    }
  }
}

out.push(`\n## The automation bridge\n\nThe connection URLs returned when a profile opens (\`/cdp/<token>/...\` for the Chrome DevTools Protocol and \`/wd/<token>/...\` for WebDriver) are not part of this list: their session token is their credential and they need no API key. See [Connect Puppeteer, Playwright or Selenium](/docs/automation/connect).\n`);

mkdirSync(dirname(OUT.pathname.replace(/^\/([A-Za-z]:)/, '$1')), { recursive: true });
let text = out.join('\n');
// The page is Markdown, not MDX: drop the JSX comment and keep a plain HTML one instead.
text = text.replace('{/* GENERATED by scripts/gen-api-reference.mjs from src/data/openapi.json. Do not edit by hand. */}', '<!-- GENERATED by scripts/gen-api-reference.mjs from src/data/openapi.json. Do not edit by hand. -->');
writeFileSync(OUT, text);
console.log(`wrote ${count} endpoints to ${OUT.pathname}`);
