import Image from 'next/image';
import { ArrowRight, CalendarCheck, Leaf } from 'lucide-react';

import { ECO_HERO, ECO_SITE } from '@/config/demos/eco-house';

export function EcoHero() {
  const {
    badge,
    title,
    titleAccent,
    subtitle,
    primaryCta,
    secondaryCta,
    imageAlt,
    stats,
  } = ECO_HERO;

  return (
    <section className="relative overflow-hidden">
      <div className="bg-accent/10 pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full blur-3xl" />
      <div className="bg-primary/10 pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="border-border bg-muted text-muted-foreground inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide">
            <Leaf className="text-primary h-3.5 w-3.5" aria-hidden="true" />
            {badge}
          </p>

          <h1 className="text-foreground mt-6 text-4xl leading-[1.06] font-bold tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {title} <span className="text-primary">{titleAccent}</span>
          </h1>

          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#booking"
              className="bg-accent text-accent-foreground hover:bg-accent/90 inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-colors"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {primaryCta}
            </a>
            <a
              href="#cabins"
              className="border-border bg-background text-foreground hover:border-primary inline-flex h-12 items-center justify-center gap-2 rounded-full border px-6 text-base font-semibold transition-colors"
            >
              {secondaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="border-border mt-10 grid gap-5 border-t pt-8 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-primary text-2xl font-bold tracking-tight sm:text-3xl">
                  {stat.value}
                </p>
                <p className="text-foreground mt-1 text-sm font-semibold">
                  {stat.label}
                </p>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                  {stat.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="border-border bg-muted shadow-primary/10 relative aspect-[4/3] overflow-hidden rounded-[2rem] border shadow-xl">
            <Image
              src="/demos/eco-house/hero-cabin.svg"
              alt={imageAlt}
              width={1200}
              height={900}
              priority
              unoptimized
              className="h-full w-full object-cover"
            />
          </div>
          <div className="border-border bg-background/95 absolute -bottom-4 left-4 rounded-2xl border px-4 py-3 shadow-lg backdrop-blur sm:left-6">
            <p className="text-muted-foreground text-[11px] font-medium tracking-wide uppercase">
              Локация
            </p>
            <p className="text-foreground mt-0.5 text-sm font-semibold">
              {ECO_SITE.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
