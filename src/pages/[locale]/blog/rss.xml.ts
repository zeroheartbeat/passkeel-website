// /de/blog/rss.xml, /fr/blog/rss.xml: built only for a language that has translated posts (src/lib/rss.ts).
import { rssResponse } from '../../../lib/rss';
import { getPosts } from '../../../i18n/content';
import { PREFIXED_LOCALES, type Locale } from '../../../i18n';

export async function getStaticPaths() {
  const out = [];
  for (const locale of PREFIXED_LOCALES) if ((await getPosts(locale)).length) out.push({ params: { locale } });
  return out;
}
export const GET = ({ site, params }: { site: URL; params: { locale: Locale } }) => rssResponse(params.locale, site);
