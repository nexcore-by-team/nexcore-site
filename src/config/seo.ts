import type { Metadata } from 'next';

import { servicesContent } from '@/config/services';
import { siteConfig } from '@/config/site';

export const siteOrigin = new URL(siteConfig.url);

export const homeTitle = 'NEXCORE — разработка сайтов для бизнеса в Минске';
export const homeDescription =
  `Авторская веб-студия NEXCORE в Минске. Лендинги от ${servicesContent.tariffs[0].priceFrom} BYN, многостраничные сайты, индивидуальный дизайн, техническое SEO и аналитика.`;

/** Enable only for verified production builds serving nexcore.by. */
export const isSiteIndexable =
  process.env.NODE_ENV === 'production' &&
  process.env.SITE_INDEXABLE === 'true' &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');

export const seoImage = {
  url: '/og-nexcore.jpg',
  width: 1200,
  height: 630,
  alt: 'NEXCORE — дизайн, разработка сайтов и SEO в Минске',
} as const;

export function absoluteUrl(path: string): string {
  return path === '/' ? siteOrigin.origin : new URL(path, siteOrigin).href;
}

/** Page-specific canonical and sharing metadata, not inherited from home. */
export function createPageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
  const canonical = absoluteUrl(path);
  const indexable = isSiteIndexable && index;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: 'ru_BY',
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      images: [seoImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [seoImage.url],
    },
    robots: {
      index: indexable,
      follow: true,
      ...(indexable
        ? { googleBot: { index: true, follow: true, 'max-image-preview': 'large' } }
        : {}),
    },
  };
}
