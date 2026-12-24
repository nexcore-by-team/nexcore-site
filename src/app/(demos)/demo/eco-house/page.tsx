import type { Metadata } from 'next';
import type { CSSProperties } from 'react';

import { DemoTopBar } from '@/components/shared/DemoTopBar';
import { EcoNavbar } from '@/components/demos/eco-house/EcoNavbar';
import { EcoHero } from '@/components/demos/eco-house/EcoHero';
import { EcoCabinsSection } from '@/components/demos/eco-house/EcoCabinsSection';
import { EcoBookingCalculator } from '@/components/demos/eco-house/EcoBookingCalculator';
import { EcoAmenitiesAndReviews } from '@/components/demos/eco-house/EcoAmenitiesAndReviews';
import { EcoFaqAndFooter } from '@/components/demos/eco-house/EcoFaqAndFooter';
import { buildEcoJsonLd } from '@/lib/demos/eco-jsonld';

export function generateMetadata(): Metadata {
  const title = 'Хвоя & Тишь — эко-домики у озера Нарочь | Демо-лендинг NEXCORE';
  const description =
    'Уединённые A-frame, барнхаус и геокупол в сосновом лесу на берегу озера Нарочь. Банный чан, сапборды, звёздное небо и бесконтактный заезд 24/7. Демо-лендинг NEXCORE.';

  return {
    metadataBase: new URL('https://nexcore.by'),
    title,
    description,
    alternates: { canonical: '/demo/eco-house' },
    openGraph: {
      type: 'website',
      locale: 'ru_RU',
      url: '/demo/eco-house',
      siteName: 'NEXCORE',
      title,
      description,
      images: [{ url: '/demos/eco-house/hero-cabin.svg', width: 1200, height: 900, alt: 'A-frame домик у озера Нарочь на закате' }],
    },
  };
}

const ecoThemeVars: CSSProperties & Record<`--${string}`, string> = {
  '--background': '#FAF8F5', '--foreground': '#1A241E',
  '--card': '#F2EFE9', '--card-foreground': '#1A241E',
  '--popover': '#FAF8F5', '--popover-foreground': '#1A241E',
  '--primary': '#1E3A2F', '--primary-foreground': '#FAF8F5',
  '--secondary': '#F2EFE9', '--secondary-foreground': '#1E3A2F',
  '--muted': '#F2EFE9', '--muted-foreground': '#5C6961',
  '--accent': '#C26D4A', '--accent-foreground': '#FAF8F5',
  '--destructive': '#B4402C', '--border': '#DED7CB',
  '--input': '#DED7CB', '--ring': '#C26D4A',
};

export default function EcoHouseDemoPage() {
  const jsonLd = JSON.stringify(buildEcoJsonLd()).replace(/</g, '\\u003c');

  return (
    <div
      id="top"
      style={ecoThemeVars}
      className="bg-background text-foreground min-h-screen font-sans"
    >
      <DemoTopBar projectTitle="Хвоя & Тишь" nicheLabel="Экотуризм и аренда коттеджей" />
      <EcoNavbar />
      <main>
        <EcoHero />
        <EcoCabinsSection />
        <EcoBookingCalculator />
        <EcoAmenitiesAndReviews />
        <EcoFaqAndFooter />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
    </div>
  );
}
