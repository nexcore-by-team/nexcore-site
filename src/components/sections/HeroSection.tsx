import Link from "next/link";
import { FileCheck2, Palette, Send, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/shared/LeadForm";
import { heroContent } from "@/config/hero";
import { ScrollToSectionButton } from "@/components/shared/ScrollToSectionButton";

const trustIcons = {
  palette: Palette,
  shield: ShieldCheck,
  file: FileCheck2,
} as const;

export function HeroSection() {
  const { badge, title, description, buttons, trustItems, form } = heroContent;

  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-16 lg:py-24">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 -z-20" />
      <div className="pointer-events-none absolute top-1/4 -left-24 -z-10 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-24 -z-10 h-[420px] w-[420px] rounded-full bg-primary/15 blur-[130px]" />

      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-muted-foreground backdrop-blur sm:text-xs">
            <span className="shadow-dot h-1.5 w-1.5 rounded-full bg-primary" />
            {badge}
          </div>

          <h1 className="text-4xl leading-[1.05] font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {title.prefix}
            <span className="text-primary">{title.accent1}</span>
            {title.middle}
            {title.beforeAccent2}
            <span className="text-primary">{title.accent2}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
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
              className="w-full cursor-pointer border-border bg-card/60 text-foreground transition-colors duration-200 hover:border-primary hover:bg-primary/20 hover:text-white dark:border-border dark:bg-card/60 dark:hover:border-primary dark:hover:bg-primary/20 dark:hover:text-white sm:w-auto"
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

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-muted-foreground">
            {trustItems.map((item) => {
              const Icon = trustIcons[item.icon];
              return (
                <div key={item.text} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0 text-primary" />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
          <div className="relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/25 via-transparent to-transparent blur-xl" />
            <div
              id="contact"
              className="shadow-glow relative scroll-mt-24 rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <div className="mb-5">
                <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                  {form.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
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
