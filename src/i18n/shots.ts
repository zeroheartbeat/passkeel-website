// Screenshots with alt text in a language. SHOTS (src/shots.ts) holds the images and the English alt text;
// src/i18n/shots/<locale>.ts holds translated alt texts by the same key. A key not translated yet keeps the
// English alt. Use in a page:  const SH = shotsFor(locale);  <Shot src={SH.proxies.src} alt={SH.proxies.alt} />
import { SHOTS } from '../shots';
import type { Locale } from './config';
import de from './shots/de';
import fr from './shots/fr';
import es from './shots/es';

export type ShotKey = keyof typeof SHOTS;
export type ShotAlts = Partial<Record<ShotKey, string>>;
const ALTS: Partial<Record<Locale, ShotAlts>> = { de, fr, es };

export function shotsFor(locale: Locale): typeof SHOTS {
  const alts = ALTS[locale];
  if (!alts) return SHOTS;
  return Object.fromEntries(Object.entries(SHOTS).map(([k, v]) => [k, { ...v, alt: alts[k as ShotKey] ?? v.alt }])) as typeof SHOTS;
}
