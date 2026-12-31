import type { MetadataRoute } from 'next';

import { absoluteUrl, isSiteIndexable } from '@/config/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isSiteIndexable) return [];

  // List only canonical, indexable pages that actually exist.
  // Add published blog and case URLs here when their routes go live.
  return [{ url: absoluteUrl('/') }];
}
