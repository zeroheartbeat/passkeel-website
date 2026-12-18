// Checks the translations (no build needed): `npm run check:i18n`.
//  1. src/i18n/de.ts, fr.ts and es.ts have exactly the keys of en.ts (no missing, no extra).
//  2. No banned word in any translated file: "Delta1", "preview", "trial" and their translations
//     (Vorschau, Testversion, Beta, aperçu, version d'essai, essai, vista previa, versión de prueba,
//     prueba gratuita). See src/i18n/GLOSSARY.md.
// Exits 1 on any problem.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const LOCALES = ['de', 'fr', 'es']; // src/i18n/config.ts PREFIXED_LOCALES
let problems = 0;

const keys = (file) => new Set([...readFileSync(join(ROOT, 'src/i18n', file), 'utf8').matchAll(/^\s*'([^']+)':/gm)].map((m) => m[1]));
const en = keys('en.ts');
for (const l of LOCALES) {
  const k = keys(`${l}.ts`);
  for (const x of en) if (!k.has(x)) { console.log(`MISSING src/i18n/${l}.ts: '${x}'`); problems++; }
  for (const x of k) if (!en.has(x)) { console.log(`EXTRA   src/i18n/${l}.ts: '${x}' (not in en.ts)`); problems++; }
}

// Spanish: "vista previa", "versión de prueba", "prueba gratuita" (and plurals); plain "prueba" (test, proof) is fine.
const BANNED = /\b(delta[\s-]?1\w*|preview\w*|trial\w*|vorschau\w*|testversion\w*|beta|aperçu\w*|essai\w*|vistas?\s+previas?|versi[óo]n(?:es)?\s+de\s+prueba|pruebas?\s+gratuitas?)\b/giu;
const walk = (d) => (existsSync(d) ? readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)])) : []);
const translated = [
  ...LOCALES.flatMap((l) => [`src/i18n/${l}.ts`, `src/i18n/shots/${l}.ts`]),
  ...walk(join(ROOT, 'src/i18n/pages')).filter((f) => LOCALES.some((l) => f.endsWith(`${l}.ts`))).map((f) => relative(ROOT, f)),
  ...LOCALES.flatMap((l) => [`src/pages/${l}`, `src/content/blog/${l}`, `src/content/docs/${l}`].flatMap((d) => walk(join(ROOT, d)).map((f) => relative(ROOT, f)))),
].filter((f) => /\.(ts|astro|md|mdx)$/.test(f) && existsSync(join(ROOT, f)));
for (const f of translated) {
  const md = /\.mdx?$/.test(f);
  let fence = false;
  readFileSync(join(ROOT, f), 'utf8').split('\n').forEach((raw, i) => {
    let line = raw.replace(/\r$/, ''); // CRLF checkouts
    // Control characters: a botched "$1" regex replacement once turned "$5" into "\x01 $" on the live de/fr pricing page.
    if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(line)) { console.log(`CONTROL ${f.replace(/\\/g, '/')}:${i + 1}: control character in text`); problems++; }
    if (/^\s*(\/\/|\*|import )/.test(line)) return; // code comments and imports
    // Markdown code (fenced blocks and `inline spans`) holds API identifiers such as /v1/import/preview or the beta channel.
    if (md && /^\s*```/.test(line)) { fence = !fence; return; }
    if (md && fence) return;
    if (md && /^#+ [A-Z]+ \/\S*$/.test(line)) return; // endpoint headings in the API reference, e.g. "### POST /v1/import/preview"
    if (md) line = line.replace(/`[^`]*`/g, '');
    // The app's import button is literally labelled "Preview", and Outreach's toolbar "Preview as" (English-only
    // app); docs quote them as **Preview** and **Preview as**.
    if (md) line = line.replace(/\*\*Preview( as)?\*\*/g, '');
    for (const m of line.matchAll(BANNED)) { console.log(`BANNED  ${f.replace(/\\/g, '/')}:${i + 1}: "${m[0]}"`); problems++; }
  });
}
console.log(`${en.size} UI keys, ${translated.length} translated files checked, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
