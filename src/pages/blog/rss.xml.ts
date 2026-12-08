// RSS 2.0 feed of the English blog at /blog/rss.xml (English posts only; see src/lib/rss.ts).
import { rssResponse } from '../../lib/rss';

export const GET = ({ site }: { site: URL }) => rssResponse('en', site);
