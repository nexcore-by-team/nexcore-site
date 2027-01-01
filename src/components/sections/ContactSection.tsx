import Link from 'next/link';
import { ArrowUpRight, Check, Mail, Send } from 'lucide-react';

import { LeadForm } from '@/components/shared/LeadForm';
import { ctaContent } from '@/config/cta';
import { heroContent } from '@/config/hero';
import { siteConfig } from '@/config/site';
import { isLeadIntakeEnabled } from '@/config/lead-intake';

export function ContactSection() {
  const { badge, title, description, compactDescription, telegramLabel, points } = ctaContent;
  const { form } = heroContent;
  const intakeEnabled = isLeadIntakeEnabled();

  return (
    <section
      aria-labelledby="contact-title"
      className="bg-background text-foreground relative isolate overflow-hidden py-10 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_45%,rgba(0,240,255,0.06),transparent_60%)]"
      />
      <div className="mx-auto grid max-w-6xl items-start gap-4 px-4 sm:gap-5 sm:px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
        <div className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none lg:pt-2">
          <p className="text-primary mb-3 font-mono text-xs tracking-[0.15em]">
            {badge}
          </p>
          <h2
            id="contact-title"
            className="text-foreground text-[clamp(2.5rem,5vw,3.5rem)] lg:text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.055em]"
          >
            {title.prefix}
            <span className="text-primary lg:block">{title.accent}</span>
          </h2>
          <p className="text-muted-foreground mt-3 hidden max-w-md text-base leading-relaxed sm:text-lg lg:block">
            {description}
          </p>
          <p className="text-muted-foreground mt-3 text-base leading-relaxed sm:text-lg lg:hidden">
            {compactDescription}
          </p>
          <ul className="text-foreground mt-4 hidden space-y-2 text-sm sm:text-base lg:block">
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

          {intakeEnabled && (
            <div className="border-border mt-3 border-t pt-2 lg:mt-5 lg:max-w-md lg:pt-3">
              <p className="text-muted-foreground sr-only lg:not-sr-only lg:mb-1 lg:text-sm">
                Удобнее связаться напрямую?
              </p>
              <div className="flex flex-wrap items-start gap-x-5 lg:flex-col lg:gap-1">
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
          )}
        </div>

        <div
          id="contact"
          className="contact-anchor section-light border-border bg-card text-foreground mx-auto w-full max-w-xl min-w-0 rounded-2xl border p-4 shadow-[0_18px_60px_rgba(0,0,0,0.3)] sm:p-6 lg:mx-0"
        >
          {intakeEnabled ? (
            <LeadForm title={form.title} subtitle={form.subtitle} />
          ) : (
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Свяжитесь напрямую
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                Расскажите о проекте в Telegram или письмом. Обсудим задачу и
                подходящий формат работы.
              </p>
              <Link
                href={siteConfig.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground hover:bg-accent flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 font-semibold"
              >
                <Send aria-hidden="true" className="size-4" />
                {telegramLabel}
              </Link>
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="text-primary border-border flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium break-all"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                {siteConfig.links.email}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
