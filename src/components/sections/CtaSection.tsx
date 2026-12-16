import Link from 'next/link';
import { Send } from 'lucide-react';

import { ScrollToSectionButton } from '@/components/shared/ScrollToSectionButton';
import { Button } from '@/components/ui/button';
import { ctaContent } from '@/config/cta';
import { siteConfig } from '@/config/site';

export function CtaSection() {
  const { badge, title, description, primaryCta, telegramLabel, points } =
    ctaContent;

  return (
    <section
      aria-labelledby="cta-title"
      className="border-border bg-background relative overflow-hidden border-b py-16 lg:py-24"
    >
      <div className="bg-tech-grid pointer-events-none absolute inset-0 -z-20" />
      <div className="bg-primary/10 pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]" />

      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div className="border-border bg-card/90 text-muted-foreground mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-wide sm:text-xs">
          <span className="shadow-dot bg-primary h-1.5 w-1.5 rounded-full" />
          {badge}
        </div>

        <h2
          id="cta-title"
          className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
        >
          {title.prefix}
          <span className="text-primary">{title.accent}</span>
        </h2>

        <p className="text-muted-foreground mx-auto mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
          {description}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <ScrollToSectionButton
            label={primaryCta}
            targetId={siteConfig.cta.targetId}
            block="center"
            variant="default"
            size="lg"
            className="w-full sm:w-auto sm:min-w-[216px]"
          />

          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full cursor-pointer border-border bg-card/60 text-foreground transition-colors duration-200 hover:border-primary hover:bg-primary/20 hover:text-white dark:border-border dark:bg-card/60 dark:hover:border-primary dark:hover:bg-primary/20 dark:hover:text-white sm:w-auto sm:min-w-[216px]"
          >
            <Link
              href={siteConfig.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Send className="mr-2 h-4 w-4" />
              {telegramLabel}
            </Link>
          </Button>
        </div>

        <ul className="text-muted-foreground mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <span className="bg-primary h-1.5 w-1.5 rounded-full" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
