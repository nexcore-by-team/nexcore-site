import Link from 'next/link';
import { Check, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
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
      className="bg-background py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-primary mb-5 font-mono text-xs tracking-widest">
            {badge}
          </p>
          <h2
            id="contact-title"
            className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            {title.prefix}
            <span className="text-primary">{title.accent}</span>
          </h2>
          <p className="text-muted-foreground mt-5 max-w-md text-base leading-relaxed sm:text-lg">
            {description}
          </p>
          <ul className="text-muted-foreground mt-8 space-y-3 text-sm">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <Check aria-hidden="true" className="text-primary h-4 w-4 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" size="lg" className="mt-8">
            <Link
              href={siteConfig.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Send aria-hidden="true" className="mr-2 h-4 w-4" />
              {telegramLabel}
            </Link>
          </Button>
        </div>

        <div
          id="contact"
          className="shadow-glow border-border bg-card mx-auto w-full max-w-xl scroll-mt-24 rounded-2xl border p-5 sm:p-6 lg:mx-0"
        >
          <LeadForm title={form.title} subtitle={form.subtitle} />
        </div>
      </div>
    </section>
  );
}