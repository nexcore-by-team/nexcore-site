import type { Metadata } from 'next';
import type { CSSProperties } from 'react';

import { DemoTopBar } from '@/components/shared/DemoTopBar';
import { AutoNavbar } from '@/components/demos/auto-service/AutoNavbar';
import { AutoHero } from '@/components/demos/auto-service/AutoHero';
import { AutoServicesGrid } from '@/components/demos/auto-service/AutoServicesGrid';
import { AutoServiceCalculator } from '@/components/demos/auto-service/AutoServiceCalculator';
import { AutoBranchesAndStandards } from '@/components/demos/auto-service/AutoBranchesAndStandards';
import { AutoFaqAndFooter } from '@/components/demos/auto-service/AutoFaqAndFooter';

export function generateMetadata(): Metadata {
  const title = 'APEX GARAGE — автосервис и шиномонтаж в Минске | Демо-лендинг NEXCORE';
  const description =
    'Шиномонтаж R13–R22 от 25 минут, ремонт подвески и тормозов, плановое ТО и 3D-развал-схождение на стенде Hunter. Два филиала в Минске, гарантия 12 месяцев и онлайн-расчёт стоимости визита.';

  return {
    metadataBase: new URL('https://nexcore.by'),
    title,
    description,
    alternates: { canonical: '/demo/auto-service' },
    openGraph: {
      type: 'website',
      locale: 'ru_RU',
      url: '/demo/auto-service',
      siteName: 'NEXCORE',
      title,
      description,
      images: [{ url: '/demos/auto-service/hero-garage.svg', width: 1200, height: 900, alt: 'Подъёмник с автомобилем и схема колеса APEX GARAGE' }],
    },
  };
}

const autoThemeVars: CSSProperties & Record<`--${string}`, string> = {
  '--background': '#111315', '--foreground': '#F3F4F6',
  '--card': '#1A1D21', '--card-foreground': '#F3F4F6',
  '--popover': '#1A1D21', '--popover-foreground': '#F3F4F6',
  '--primary': '#F97316', '--primary-foreground': '#111315',
  '--secondary': '#262A30', '--secondary-foreground': '#F3F4F6',
  '--muted': '#1A1D21', '--muted-foreground': '#9CA3AF',
  '--accent': '#F97316', '--accent-foreground': '#111315',
  '--destructive': '#EF4444', '--border': '#262A30',
  '--input': '#262A30', '--ring': '#F97316',
};

export default function AutoServiceDemoPage() {
  return (
    <div
      id="top"
      style={autoThemeVars}
      className="bg-background text-foreground min-h-screen font-sans"
    >
      <DemoTopBar projectTitle="APEX GARAGE" nicheLabel="СТО и шиномонтаж" />
      <AutoNavbar />
      <main>
        <AutoHero />
        <AutoServicesGrid />
        <AutoServiceCalculator />
        <AutoBranchesAndStandards />
        <AutoFaqAndFooter />
      </main>
    </div>
  );
}
