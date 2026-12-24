import Image from 'next/image';
import { ArrowRight, CalendarCheck, Phone, ShieldCheck } from 'lucide-react';

import { AUTO_HERO, AUTO_SITE } from '@/config/demos/auto-service';

export function AutoHero() {
  const {
    badge,
    title,
    titleAccent,
    subtitle,
    primaryCta,
    secondaryCta,
    imageAlt,
    metrics,
  } = AUTO_HERO;

  return (
    <section className="border-border relative overflow-hidden border-b">
      <div className="bg-primary/10 pointer-events-none absolute -top-44 right-[-8%] h-[34rem] w-[34rem] rounded-full blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="border-primary/40 bg-primary/10 text-primary inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase">
            <span
              className="bg-primary motion-safe:animate-pulse h-2 w-2 rounded-full"
              aria-hidden="true"
            />
            {badge}
          </p>

          <h1 className="text-foreground mt-6 text-4xl leading-[0.98] font-black tracking-tight uppercase sm:text-6xl lg:text-[4.15rem]">
            {title}
            <span className="text-primary mt-2 block text-[0.82em] leading-[1.03]">
              {titleAccent}
            </span>
          </h1>

          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#calculator"
              className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-12 items-center justify-center gap-2 rounded-sm px-6 text-sm font-bold tracking-wide uppercase transition-colors"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              {primaryCta}
            </a>
            <a
              href="#services"
              className="border-border bg-secondary/60 text-foreground hover:border-primary inline-flex h-12 items-center justify-center gap-2 rounded-sm border px-6 text-sm font-bold tracking-wide uppercase transition-colors"
            >
              {secondaryCta}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="text-muted-foreground mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <a
              href={AUTO_SITE.emergencyPhoneHref}
              className="text-foreground hover:text-primary inline-flex items-center gap-2 font-semibold transition-colors"
            >
              <Phone className="text-primary h-3.5 w-3.5" aria-hidden="true" />
              {AUTO_SITE.emergencyPhone}
            </a>
            <span className="font-mono tracking-[0.12em] uppercase">
              {AUTO_SITE.emergencyLabel}
            </span>
          </div>

          <div className="border-border mt-9 grid gap-5 border-t pt-7 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="border-primary/70 border-l-2 pl-3.5"
              >
                <p className="text-foreground font-mono text-base font-bold tracking-tight sm:text-lg">
                  {metric.value}
                </p>
                <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="border-border bg-card relative aspect-[4/3] overflow-hidden rounded-sm border shadow-2xl shadow-black/50">
            <div className="bg-primary absolute top-0 right-0 left-0 z-10 h-1" />
            <Image
              src="/demos/auto-service/hero-garage.svg"
              alt={imageAlt}
              width={1200}
              height={900}
              priority
              unoptimized
              className="h-full w-full object-cover"
            />
            <div className="border-border bg-background/90 absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-sm border px-4 py-3 backdrop-blur sm:left-auto sm:max-w-xs">
              <div>
                <p className="text-primary font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">
                  Режим работы
                </p>
                <p className="text-foreground mt-0.5 text-xs font-semibold sm:text-sm">
                  {AUTO_SITE.branches[0].hours}
                </p>
              </div>
              <ShieldCheck
                className="text-primary h-6 w-6 shrink-0"
                aria-hidden="true"
              />
            </div>
          </div>
          <div
            className="border-primary pointer-events-none absolute -top-3 -left-3 hidden h-16 w-16 border-t-2 border-l-2 sm:block"
            aria-hidden="true"
          />
          <div
            className="border-primary pointer-events-none absolute -right-3 -bottom-3 hidden h-16 w-16 border-r-2 border-b-2 sm:block"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
