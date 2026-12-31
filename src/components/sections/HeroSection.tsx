import { ArrowDown, FileCheck2, Palette, ShieldCheck } from 'lucide-react';

import { heroContent } from '@/config/hero';
import { siteConfig } from '@/config/site';
import { ScrollToSectionButton } from '@/components/shared/ScrollToSectionButton';
import { HeroCore } from './hero/HeroCore';

const trustIcons = {
  palette: Palette,
  shield: ShieldCheck,
  file: FileCheck2,
} as const;

export function HeroSection() {
  const { badge, title, description, buttons, trustItems } = heroContent;

  return (
    <section className="hero-screen bg-background relative isolate overflow-hidden py-8 sm:py-16 lg:py-16 xl:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_50%,color-mix(in_oklab,var(--primary)_6%,transparent),transparent_55%)]"
      />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-4 px-4 sm:px-6 lg:flex-1 lg:grid-cols-[1.04fr_1fr] lg:gap-8">
        <div className="relative z-10 max-w-xl">
          <p className="text-muted-foreground mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] sm:mb-6 sm:text-xs">
            <span
              aria-hidden="true"
              className="shadow-dot bg-primary h-1.5 w-1.5 shrink-0 rounded-full"
            />
            {badge}
          </p>
          <h1 className="text-foreground text-[clamp(2.35rem,5.1vw,3.65rem)] leading-[1.06] font-semibold tracking-[-0.045em]">
            {title.prefix}
            {title.accent1}
            {title.middle}
            {title.beforeAccent2}
            <span className="text-primary block">{title.accent2}</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-lg text-base leading-relaxed sm:mt-6 sm:text-lg">
            {description}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <ScrollToSectionButton
              label={siteConfig.cta.label}
              targetId={siteConfig.cta.targetId}
              variant="default"
              showIcon
              className="h-12 w-full px-6 sm:w-auto"
            />
            <ScrollToSectionButton
              label={buttons.primary}
              targetId="services"
              className="h-12 w-full px-6 sm:w-auto"
            />
          </div>
          <ul className="text-muted-foreground mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs sm:mt-8 sm:text-sm">
            {trustItems.map((item) => {
              const Icon = trustIcons[item.icon];
              return (
                <li key={item.text} className="flex items-center gap-2">
                  <Icon
                    aria-hidden="true"
                    className="text-primary h-4 w-4 shrink-0"
                  />
                  {item.text}
                </li>
              );
            })}
          </ul>
        </div>
        <HeroCore />
      </div>
      <a
        href="#services"
        className="text-muted-foreground hover:text-primary focus-visible:ring-ring mx-auto hidden min-h-11 items-center gap-2 rounded-sm px-3 font-mono text-xs tracking-wider transition-colors focus-visible:ring-2 focus-visible:outline-none lg:inline-flex"
      >
        Листайте вниз
        <ArrowDown aria-hidden="true" className="text-primary h-4 w-4" />
      </a>
    </section>
  );
}
