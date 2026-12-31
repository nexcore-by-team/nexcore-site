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

export interface SeoImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export const seoImage: SeoImage = {
  url: '/og-nexcore.jpg',
  width: 1200,
  height: 630,
  alt: 'NEXCORE — дизайн, разработка сайтов и SEO в Минске',
};

export function absoluteUrl(path: string): string {
  return path === '/' ? siteOrigin.origin : new URL(path, siteOrigin).href;
}

/** Page-specific canonical and sharing metadata, not inherited from home. */
export function createPageMetadata({
  title,
  description,
  path,
  index = true,
  image = seoImage,
  article,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  image?: SeoImage;
  article?: {
    publishedTime: string;
    modifiedTime?: string;
    author: { name: string; url: string };
  };
}): Metadata {
  const canonical = absoluteUrl(path);
  const indexable = isSiteIndexable && index;
  const graph = {
    locale: 'ru_BY',
    siteName: siteConfig.name,
    title,
    description,
    url: canonical,
    images: [image],
  };
  return {
    title,
    description,
    alternates: { canonical },
    ...(article ? { authors: [article.author] } : {}),
    openGraph: article
      ? {
          ...graph,
          type: 'article',
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          authors: [article.author.url],
        }
      : { ...graph, type: 'website' },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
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
