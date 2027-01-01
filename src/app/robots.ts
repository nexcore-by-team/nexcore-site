import type { MetadataRoute } from 'next';

import { absoluteUrl, isSiteIndexable } from '@/config/seo';

export default function robots(): MetadataRoute.Robots {
  // Allow conventional crawlers to read the noindex meta tag on previews.
  // An indiscriminate Disallow: / would prevent them from seeing that tag.
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      isSiteIndexable
        ? { userAgent: 'OAI-SearchBot', allow: '/' }
        : { userAgent: 'OAI-SearchBot', disallow: '/' },
      // Search citations and training are separate choices.
      { userAgent: 'GPTBot', disallow: '/' },
    ],
    ...(isSiteIndexable ? { sitemap: absoluteUrl('/sitemap.xml') } : {}),
  };
}
