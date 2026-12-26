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
    detailImage,
    detailImageAlt,
    metrics,
    philosophy,
  } = BEAUTY_HERO;

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-accent/10 pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="border-border text-muted-foreground flex items-center justify-between gap-4 border-b pb-5 font-mono text-[10px] tracking-[0.2em] uppercase">
          <span className="inline-flex items-center gap-2">
            <Sparkles className="text-accent h-3.5 w-3.5" aria-hidden="true" />
            {badge}
          </span>
          <span className="hidden sm:inline">Минск · {BEAUTY_SITE.hours}</span>
        </div>

        <div className="mx-auto max-w-4xl pt-12 pb-12 text-center sm:pt-16 sm:pb-14">
          <h1 className="text-foreground font-serif text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {title}
            <span className="text-accent mt-1 block italic">{titleAccent}</span>
          </h1>

          <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
        </div>

        <dl
          aria-label="Ключевые факты о студии"
          className="border-border grid border-y sm:grid-cols-3"
        >
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="border-border border-t px-4 py-5 text-center first:border-t-0 sm:border-t-0 sm:border-l sm:first:border-l-0"
            >
              <dt className="sr-only">{metric.label}</dt>
              <dd>
                <p className="text-foreground font-serif text-xl font-medium tracking-tight sm:text-2xl">
                  {metric.value}
                </p>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                  {metric.label}
                </p>
              </dd>
            </div>
          ))}
        </dl>

        <div className="grid items-end gap-8 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-7">
            <div className="border-border bg-muted relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl border shadow-2xl shadow-black/5">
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
            <div className="border-border bg-background/95 absolute right-4 bottom-6 rounded-2xl border px-4 py-3 shadow-lg backdrop-blur sm:right-6">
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

          <div className="relative lg:col-span-5 lg:pb-8">
            <div className="border-border bg-muted relative ml-auto aspect-[4/5] w-4/5 overflow-hidden rounded-t-3xl rounded-b-[999px] border shadow-xl lg:w-[88%]">
              <Image
                src={detailImage}
                alt={detailImageAlt}
                width={800}
                height={1000}
                unoptimized
                className="h-full w-full object-cover"
              />
            </div>
            <div className="border-border bg-card relative -mt-16 mr-auto max-w-sm rounded-3xl border p-6 shadow-xl lg:-ml-6">
              <p className="text-accent text-[10px] font-semibold tracking-[0.2em] uppercase">
                {philosophy.title}
              </p>
              <p className="text-foreground mt-3 font-serif text-xl leading-snug italic">
                «{philosophy.quote}»
              </p>
              <p className="text-muted-foreground mt-3 text-xs leading-relaxed">
                {philosophy.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
