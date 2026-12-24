import { BEAUTY_FAQ, BEAUTY_SITE } from '@/config/demos/beauty-studio';

export function buildBeautyJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BeautySalon',
        name: BEAUTY_SITE.brand,
        description: BEAUTY_SITE.description,
        telephone: BEAUTY_SITE.phone,
        openingHours: 'Mo-Su 09:00-21:00',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'ул. Киселёва, 18',
          addressLocality: 'Минск',
          addressCountry: 'BY',
        },
        sameAs: [BEAUTY_SITE.instagramUrl],
        priceRange: '65–320 BYN',
      },
      {
        '@type': 'FAQPage',
        mainEntity: BEAUTY_FAQ.map((item) => ({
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
