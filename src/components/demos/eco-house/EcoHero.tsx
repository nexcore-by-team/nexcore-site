import Image from 'next/image';
import { ArrowRight, CalendarCheck, Leaf } from 'lucide-react';

import { ECO_HERO } from '@/config/demos/eco-house';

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
    <section className="relative isolate flex min-h-[82vh] overflow-hidden bg-[#0F221B]">
      <Image
        src="/demos/eco-house/hero-cabin.svg"
        alt={imageAlt}
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-tr from-[#0F221B]/90 via-[#1E3A2F]/70 to-[#1E3A2F]/40"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-end px-4 pt-24 pb-8 sm:px-6 sm:pt-32 sm:pb-12">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#FAF8F5] backdrop-blur-md">
            <Leaf className="h-3.5 w-3.5 text-[#F1D5C6]" aria-hidden="true" />
            {badge}
          </p>

          <h1 className="mt-5 text-4xl leading-[1.02] font-bold tracking-tight text-[#FAF8F5] sm:text-6xl lg:text-7xl">
            {title}
            <span className="mt-2 block text-[#F1D5C6]">{titleAccent}</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#FAF8F5]/85 sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#booking"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#9C4A2B] px-6 text-base font-semibold text-[#FAF8F5] shadow-lg shadow-black/20 transition-colors hover:bg-[#873D23] focus-visible:ring-2 focus-visible:ring-[#FAF8F5]/70 focus-visible:outline-none"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {primaryCta}
            </a>
            <a
              href="#cabins"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-base font-semibold text-[#FAF8F5] backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-[#FAF8F5]/70 focus-visible:outline-none"
            >
              {secondaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <ul
          aria-label="Ключевые факты о месте"
          className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-white/15 bg-white/15 backdrop-blur-xl sm:grid-cols-3"
        >
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="bg-[#0F221B]/70 px-5 py-4 sm:px-6 sm:py-5"
            >
              <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-mono text-2xl leading-none font-bold tracking-tight text-[#FAF8F5] sm:text-3xl">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold text-[#FAF8F5]">
                  {stat.label}
                </span>
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#FAF8F5]/85">
                {stat.note}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
