import Image from 'next/image';
import { ArrowRight, CalendarCheck, Clock, MapPin, Sparkles } from 'lucide-react';

import { BEAUTY_HERO, BEAUTY_SITE } from '@/config/demos/beauty-studio';

export function BeautyHero() {
  const {
    badge,
    title,
    titleAccent,
    subtitle,
    primaryCta,
    secondaryCta,
    imageAlt,
    metrics,
  } = BEAUTY_HERO;

  return (
    <section className="relative overflow-hidden">
      <div className="bg-accent/10 pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full blur-3xl" />
      <div className="bg-accent/10 pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <div>
          <p className="border-border bg-muted text-muted-foreground inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide">
            <Sparkles className="text-accent h-3.5 w-3.5" aria-hidden="true" />
            {badge}
          </p>

          <h1 className="text-foreground mt-6 font-serif text-4xl leading-[1.08] font-medium tracking-tight sm:text-5xl lg:text-[3.5rem]">
            {title}{' '}
            <span className="text-accent italic">{titleAccent}</span>
          </h1>

          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#booking"
              className="bg-accent text-accent-foreground hover:bg-accent/90 inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold tracking-wide transition-colors"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {primaryCta}
            </a>
            <a
              href="#services"
              className="border-border bg-background text-foreground hover:border-accent inline-flex h-12 items-center justify-center gap-2 rounded-full border px-7 text-sm font-semibold tracking-wide transition-colors"
            >
              {secondaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="border-border mt-10 grid gap-5 border-t pt-8 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <p className="text-foreground font-serif text-xl font-medium tracking-tight sm:text-2xl">
                  {metric.value}
                </p>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="border-border bg-muted relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border shadow-2xl shadow-black/5">
            <Image
              src="/demos/beauty-studio/hero-studio.svg"
              alt={imageAlt}
              width={1000}
              height={1250}
              priority
              unoptimized
              className="h-full w-full object-cover"
            />
          </div>
          <div className="border-border bg-background/95 absolute bottom-6 -left-2 max-w-[240px] rounded-2xl border px-4 py-3 shadow-lg backdrop-blur sm:left-0">
            <p className="text-foreground flex items-center gap-1.5 text-xs font-semibold">
              <MapPin className="text-accent h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {BEAUTY_SITE.address}
            </p>
            <p className="text-muted-foreground mt-1.5 flex items-center gap-1.5 text-[11px]">
              <Clock className="text-accent h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {BEAUTY_SITE.hours}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
