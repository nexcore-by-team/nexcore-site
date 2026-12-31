import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import portrait from '../../../public/alexey-shakhov.webp';
import { aboutContent } from '@/config/about';
import { siteConfig } from '@/config/site';

export function AboutSection() {
  const {
    badge,
    name,
    role,
    statement,
    description,
    expertiseLabel,
    expertise,
    closing,
    contactLabel,
  } = aboutContent;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-anchor chapter-screen relative isolate overflow-hidden bg-[#0a1011] py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_50%,rgba(0,240,255,0.065),transparent_60%)]"
      />
      <div
        className="mx-auto grid w-full max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-x-20 lg:gap-y-5"
      >
        <div className="order-2 lg:order-1 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <figure className="relative mx-auto max-w-[430px] lg:mx-0">
            <div className="relative overflow-hidden rounded-sm border border-white/10">
              <Image
                src={portrait}
                alt={name}
                placeholder="blur"
                sizes="(min-width: 1024px) 36vw, (min-width: 500px) 430px, 100vw"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2 border-b border-white/15 pb-4">
              <span className="text-foreground text-base font-medium">
                {name}
              </span>
              <span className="text-muted-foreground font-mono text-[11px] tracking-widest">
                NEXCORE / РАЗРАБОТКА
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="order-1 lg:order-2 lg:col-start-2 lg:row-start-1">
          <p className="text-primary mb-5 font-mono text-xs tracking-[0.15em]">
            {badge}
          </p>
          <h2
            id="about-title"
            className="text-foreground text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
          >
            {name}
          </h2>
          <p className="text-primary mt-3 text-sm font-medium sm:text-base">
            {role}
          </p>
        </div>
        <div className="order-3 lg:col-start-2 lg:row-start-2">
          <p className="text-foreground max-w-xl text-xl leading-snug font-medium tracking-tight sm:text-2xl">
            {statement}
          </p>
          <p className="text-muted-foreground mt-4 max-w-xl text-base leading-relaxed">
            {description}
          </p>

          <div className="mt-7 border-y border-white/15 py-5">
            <p className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
              {expertiseLabel}
            </p>
            <ul className="mt-4 grid gap-5 sm:grid-cols-2">
              {expertise.map((item) => (
                <li key={item.title}>
                  <p className="text-primary text-2xl font-semibold tracking-tight">
                    {item.title}
                  </p>
                  <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
              {closing}
            </p>
          </div>

          <Link
            href={siteConfig.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="group text-foreground hover:text-primary focus-visible:ring-ring mt-5 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
          >
            {contactLabel}
            <ArrowUpRight
              aria-hidden="true"
              className="text-primary h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
