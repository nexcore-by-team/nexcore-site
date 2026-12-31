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
        className="mx-auto grid w-full max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-x-20"
      >
        <div>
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
            <figcaption className="mt-5 border-b border-white/15 pb-5">
              <p className="text-foreground text-[clamp(1.45rem,3vw,1.75rem)] leading-tight font-semibold tracking-tight">
                {name}
              </p>
              <p className="text-primary mt-2 text-sm font-medium sm:text-base">
                {role}
              </p>
            </figcaption>
          </figure>
        </div>

        <div>
          <p className="text-primary mb-5 font-mono text-xs tracking-[0.15em]">
            {badge}
          </p>
          <h2
            id="about-title"
            className="text-foreground max-w-xl text-balance text-[clamp(1.95rem,3.5vw,2.85rem)] leading-[1.12] font-semibold tracking-[-0.035em]"
          >
            {statement}
          </h2>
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
                  <h3 className="text-primary text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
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
