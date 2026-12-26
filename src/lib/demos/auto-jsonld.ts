import {
  AUTO_FAQ,
  AUTO_SITE,
  AUTO_WORKSHOP_DIRECTIONS,
} from '@/config/demos/auto-service';

export function buildAutoJsonLd(): Record<string, unknown> {
  const mainBranch = AUTO_SITE.branches[0];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AutoRepair',
        '@id': 'https://nexcore.by/demo/auto-service#autorepair',
        name: AUTO_SITE.brand,
        description: AUTO_SITE.description,
        telephone: AUTO_SITE.emergencyPhone,
        priceRange: 'от 40 BYN',
        image: 'https://nexcore.by/demos/auto-service/hero-garage.svg',
        address: {
          '@type': 'PostalAddress',
          streetAddress: mainBranch.address,
          addressLocality: 'Минск',
          addressCountry: 'BY',
        },
        openingHours: 'Mo-Su 08:00-22:00',
        makesOffer: AUTO_WORKSHOP_DIRECTIONS.map((direction) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: direction.title,
            description: direction.description,
          },
          priceCurrency: 'BYN',
          price: direction.startingPriceByn,
        })),
        department: AUTO_SITE.branches.map((branch) => ({
          '@type': 'AutoRepair',
          name: branch.name,
          telephone: AUTO_SITE.emergencyPhone,
          openingHours: branch.hours,
          address: {
            '@type': 'PostalAddress',
            streetAddress: branch.address,
            addressLocality: 'Минск',
            addressCountry: 'BY',
          },
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: AUTO_FAQ.map((item) => ({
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
