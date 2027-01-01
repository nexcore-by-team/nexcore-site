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
      className="section-anchor relative isolate overflow-hidden bg-[#0a1011] py-10 sm:py-14 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_50%,rgba(0,240,255,0.065),transparent_60%)]"
      />
      <div className="mx-auto grid w-full max-w-6xl items-start gap-6 px-4 sm:px-6 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:gap-x-8 md:gap-y-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-x-14">
        <div>
          <figure className="relative grid grid-cols-[minmax(0,112px)_minmax(0,1fr)] items-center gap-4 min-[390px]:grid-cols-[132px_minmax(0,1fr)] sm:grid-cols-[180px_minmax(0,1fr)] md:block md:max-w-[220px] lg:max-w-[390px]">
            <div className="relative overflow-hidden rounded-sm border border-white/10">
              <Image
                src={portrait}
                alt={name}
                placeholder="blur"
                sizes="(min-width: 1024px) 390px, (min-width: 768px) 220px, (min-width: 640px) 180px, (min-width: 390px) 132px, 112px"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
            <figcaption className="min-w-0 md:mt-3 lg:mt-4 lg:border-b lg:border-white/15 lg:pb-4">
              <p className="text-foreground text-[clamp(1.45rem,3vw,1.75rem)] leading-tight font-semibold tracking-tight">
                {name}
              </p>
              <p className="text-primary mt-2 text-sm font-medium sm:text-base">
                {role}
              </p>
            </figcaption>
          </figure>
        </div>

        <div className="md:contents lg:block">
          <div>
            <p className="text-primary mb-3 font-mono text-xs tracking-[0.15em]">
              {badge}
            </p>
            <h2
              id="about-title"
              className="text-foreground max-w-xl text-[clamp(1.95rem,3.5vw,2.85rem)] leading-[1.12] font-semibold tracking-[-0.035em] text-balance"
            >
              {statement}
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl text-base leading-relaxed">
              {description}
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="mt-5 md:mt-0 lg:mt-5 border-y border-white/15 py-4">
              <p className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
                {expertiseLabel}
              </p>
              <ul className="mt-4 grid gap-5 sm:grid-cols-2">
                {expertise.map((item) => (
                  <li key={item.title}>
                    <h3 className="text-primary text-2xl font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mt-1 text-base leading-relaxed">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground mt-4 text-base leading-relaxed">
                {closing}
              </p>
            </div>

            <Link
              href={siteConfig.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-foreground hover:text-primary focus-visible:ring-ring mt-3 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
            >
              {contactLabel}
              <ArrowUpRight
                aria-hidden="true"
                className="text-primary h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
