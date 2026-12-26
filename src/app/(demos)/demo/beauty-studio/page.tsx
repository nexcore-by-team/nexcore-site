import type { Metadata } from 'next';
import type { CSSProperties } from 'react';

import { DemoTopBar } from '@/components/shared/DemoTopBar';
import { BeautyNavbar } from '@/components/demos/beauty-studio/BeautyNavbar';
import { BeautyHero } from '@/components/demos/beauty-studio/BeautyHero';
import { BeautyServicesAndBooking } from '@/components/demos/beauty-studio/BeautyServicesAndBooking';
import { BeautyMastersSection } from '@/components/demos/beauty-studio/BeautyMastersSection';
import { BeautyStandardsAndFaq } from '@/components/demos/beauty-studio/BeautyStandardsAndFaq';

export function generateMetadata(): Metadata {
  const title = 'LUMIÈRE — студия красоты и эстетики в Минске | Демо-лендинг NEXCORE';
  const description =
    'Камерная студия красоты LUMIÈRE в центре Минска: авторские стрижки и окрашивание, ногтевой сервис, косметология, брови и ресницы. Онлайн-запись и приветственный бонус −15% на первый визит.';

  return {
    metadataBase: new URL('https://nexcore.by'),
    title,
    description,
    alternates: { canonical: '/demo/beauty-studio' },
    openGraph: {
      type: 'website',
      locale: 'ru_RU',
      url: '/demo/beauty-studio',
      siteName: 'NEXCORE',
      title,
      description,
      images: [{ url: '/demos/beauty-studio/hero-studio.svg', width: 1000, height: 1250, alt: 'Интерьер студии красоты LUMIÈRE' }],
    },
  };
}

const beautyThemeVars: CSSProperties & Record<`--${string}`, string> = {
  '--background': '#FDFBF9', '--foreground': '#231D1B',
  '--card': '#F5ECE8', '--card-foreground': '#231D1B',
  '--popover': '#FDFBF9', '--popover-foreground': '#231D1B',
  '--primary': '#231D1B', '--primary-foreground': '#FDFBF9',
  '--secondary': '#F5ECE8', '--secondary-foreground': '#231D1B',
  '--muted': '#F5ECE8', '--muted-foreground': '#6E625E',
  '--accent': '#B87A68', '--accent-foreground': '#FDFBF9',
  '--destructive': '#B4402C', '--border': '#E6DAD3',
  '--input': '#E6DAD3', '--ring': '#B87A68',
};

export default function BeautyStudioDemoPage() {
  return (
    <div
      id="top"
      style={beautyThemeVars}
      className="bg-background text-foreground min-h-screen font-sans"
    >
      <DemoTopBar projectTitle="LUMIÈRE" nicheLabel="Студия красоты и эстетики" />
      <BeautyNavbar />
      <main>
        <BeautyHero />
        <BeautyServicesAndBooking />
        <BeautyMastersSection />
        <BeautyStandardsAndFaq />
      </main>
    </div>
  );
}
