import { aboutContent } from '@/config/about';
import { absoluteUrl, homeDescription, homeTitle, seoImage } from '@/config/seo';
import { servicesContent } from '@/config/services';
import { siteConfig } from '@/config/site';

export function homeStructuredData() {
  const organizationId = absoluteUrl('/#organization');
  const personId = absoluteUrl('/#person');
  const websiteId = absoluteUrl('/#website');
  const webpageId = absoluteUrl('/#webpage');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: siteConfig.name,
        url: absoluteUrl('/'),
        description: siteConfig.description,
        logo: {
          '@type': 'ImageObject',
          url: absoluteUrl('/apple-icon.png'),
          width: 180,
          height: 180,
        },
        image: absoluteUrl(seoImage.url),
        email: siteConfig.links.email,
        sameAs: [siteConfig.links.instagram, siteConfig.links.telegram],
        location: { '@type': 'City', name: 'Минск' },
        areaServed: { '@type': 'Country', name: 'Беларусь' },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: aboutContent.name,
        jobTitle: 'Веб-разработчик',
        url: absoluteUrl('/#about'),
        image: absoluteUrl('/alexey-shakhov.webp'),
        affiliation: { '@id': organizationId },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: absoluteUrl('/'),
        name: siteConfig.name,
        inLanguage: 'ru',
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: absoluteUrl('/'),
        name: homeTitle,
        description: homeDescription,
        isPartOf: { '@id': websiteId },
        about: [{ '@id': organizationId }, { '@id': personId }],
        inLanguage: 'ru',
      },
      ...servicesContent.tariffs.map((tariff) => ({
        '@type': 'Service',
        '@id': absoluteUrl(`/#service-${tariff.id}`),
        name: tariff.title,
        serviceType: tariff.title,
        description: tariff.audience,
        url: absoluteUrl('/#services'),
        provider: { '@id': personId },
        brand: { '@id': organizationId },
        areaServed: { '@type': 'Country', name: 'Беларусь' },
        offers: {
          '@type': 'Offer',
          url: absoluteUrl('/#services'),
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: tariff.priceFrom,
            priceCurrency: tariff.currency,
          },
        },
      })),
    ],
  };
}

export function serializeJsonLd(data: ReturnType<typeof homeStructuredData>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
