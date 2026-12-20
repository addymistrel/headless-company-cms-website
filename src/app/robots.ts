import type { MetadataRoute } from 'next';

import { isIndexingAllowed, toAbsoluteUrl } from '@/lib/seo/site-url';

export default function robots(): MetadataRoute.Robots {
  if (!isIndexingAllowed()) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: toAbsoluteUrl('/sitemap.xml'),
  };
}
