import { ECO_FAQ, ECO_SITE } from '@/config/demos/eco-house';

export function buildEcoJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LodgingBusiness',
        name: ECO_SITE.brand,
        description: ECO_SITE.tagline,
        telephone: ECO_SITE.phone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'оз. Нарочь',
          addressRegion: 'Минская область',
          addressCountry: 'BY',
        },
        priceRange: '260–340 BYN',
      },
      {
        '@type': 'FAQPage',
        mainEntity: ECO_FAQ.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}
