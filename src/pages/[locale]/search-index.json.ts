// Site search index of each other language: /de/search-index.json, /fr/search-index.json (src/i18n/search.ts).
import { searchResponse } from '../../i18n/search';
import { PREFIXED_LOCALES, type Locale } from '../../i18n';

export const getStaticPaths = () => PREFIXED_LOCALES.map((locale) => ({ params: { locale } }));
export const GET = ({ params }: { params: { locale: Locale } }) => searchResponse(params.locale);
