import Link from 'next/link';
import { ArrowUpRight, Check, Mail, Send } from 'lucide-react';

import { LeadForm } from '@/components/shared/LeadForm';
import { ctaContent } from '@/config/cta';
import { heroContent } from '@/config/hero';
import { siteConfig } from '@/config/site';

export function ContactSection() {
  const { badge, title, description, telegramLabel, points } = ctaContent;
  const { form } = heroContent;

  return (
    <section
      aria-labelledby="contact-title"
      className="bg-background text-foreground relative isolate overflow-hidden py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_45%,rgba(0,240,255,0.06),transparent_60%)]"
      />
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
        <div className="lg:pt-8">
          <p className="text-primary mb-5 font-mono text-xs tracking-[0.15em]">
            {badge}
          </p>
          <h2
            id="contact-title"
            className="text-foreground text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.055em]"
          >
            {title.prefix}
            <span className="text-primary block">{title.accent}</span>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-md text-base leading-relaxed sm:text-lg">
            {description}
          </p>
          <ul className="text-foreground mt-7 space-y-3 text-sm sm:text-base">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Check
                  aria-hidden="true"
                  className="text-primary mt-1 h-4 w-4 shrink-0"
                />
                {point}
              </li>
            ))}
          </ul>

          <div className="border-border mt-9 max-w-md border-t pt-6">
            <p className="text-muted-foreground mb-3 text-sm">
              Удобнее связаться напрямую?
            </p>
            <div className="flex flex-col items-start gap-1">
              <Link
                href={siteConfig.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-primary focus-visible:ring-ring inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
              >
                <Send aria-hidden="true" className="h-4 w-4" />
                {telegramLabel}
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                />
              </Link>
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="text-foreground hover:text-primary focus-visible:ring-ring inline-flex min-h-11 items-center gap-2 rounded-sm text-sm break-all underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
              >
                <Mail
                  aria-hidden="true"
                  className="text-primary h-4 w-4 shrink-0"
                />
                {siteConfig.links.email}
              </a>
            </div>
          </div>
        </div>

        <div
          id="contact"
          className="contact-anchor section-light border-border bg-card text-foreground mx-auto w-full max-w-xl min-w-0 rounded-2xl border p-5 shadow-[0_18px_60px_rgba(0,0,0,0.3)] sm:p-8 lg:mx-0"
        >
          <LeadForm title={form.title} subtitle={form.subtitle} />
        </div>
      </div>
    </section>
  );
}
