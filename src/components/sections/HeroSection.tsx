import Link from 'next/link';
import { FileCheck2, Palette, Send, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { LeadForm } from '@/components/shared/LeadForm';
import { heroContent } from '@/config/hero';
import { ScrollToSectionButton } from '@/components/shared/ScrollToSectionButton';

const trustIcons = {
  palette: Palette,
  shield: ShieldCheck,
  file: FileCheck2,
} as const;

export function HeroSection() {
  const { badge, title, description, buttons, trustItems, form } = heroContent;

  return (
    <section className="bg-background relative overflow-hidden py-16 lg:py-24">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 -z-20" />
      <div className="bg-primary/10 pointer-events-none absolute top-1/4 -left-24 -z-10 h-[420px] w-[420px] rounded-full blur-[120px]" />
      <div className="bg-primary/15 pointer-events-none absolute top-1/3 -right-24 -z-10 h-[420px] w-[420px] rounded-full blur-[130px]" />

      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
        <div>
          <div className="border-border bg-card/90 text-muted-foreground mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-wide sm:text-xs">
            <span className="shadow-dot bg-primary h-1.5 w-1.5 rounded-full" />
            {badge}
          </div>

          <h1 className="text-foreground text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {title.prefix}
            <span className="text-primary">{title.accent1}</span>
            {title.middle}
            {title.beforeAccent2}
            <span className="text-primary">{title.accent2}</span>
          </h1>

          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <ScrollToSectionButton
              label={buttons.primary}
              targetId="services"
            />

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border bg-card/60 text-foreground hover:border-primary hover:bg-primary/20 dark:border-border dark:bg-card/60 dark:hover:border-primary dark:hover:bg-primary/20 w-full cursor-pointer transition-colors duration-200 hover:text-white sm:w-auto dark:hover:text-white"
            >
              <Link
                href="https://t.me/nexcoreby"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Send className="mr-2 h-4 w-4" />
                {buttons.telegram}
              </Link>
            </Button>
          </div>

          <div className="text-muted-foreground mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm">
            {trustItems.map((item) => {
              const Icon = trustIcons[item.icon];
              return (
                <div key={item.text} className="flex items-center gap-2">
                  <Icon className="text-primary h-4 w-4 shrink-0" />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
          <div className="relative">
            <div className="from-primary/25 absolute -inset-1 rounded-2xl bg-gradient-to-br via-transparent to-transparent blur-xl" />
            <div
              id="contact"
              className="shadow-glow border-border bg-card relative scroll-mt-24 rounded-2xl border p-5 sm:p-6"
            >
              <div className="mb-5">
                <h2 className="text-foreground text-xl font-bold sm:text-2xl">
                  {form.title}
                </h2>
                <p className="text-muted-foreground mt-1 text-sm">
                  {form.subtitle}
                </p>
              </div>

              <LeadForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
