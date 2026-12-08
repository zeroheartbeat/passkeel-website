// English site search index (/search-index.json). Built by src/i18n/search.ts; the other languages' indexes are
// src/pages/[locale]/search-index.json.ts.
import { searchResponse } from '../i18n/search';

export const GET = () => searchResponse('en');
