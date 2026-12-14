import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { servicesContent, type ServiceTariff } from "@/config/services";
import { cn } from "@/lib/utils";

function ServiceCard({ tariff }: { tariff: ServiceTariff }) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-2xl border bg-card p-6 sm:p-8",
        tariff.featured
          ? "border-primary/50 bg-gradient-to-b from-primary/10 via-card to-card shadow-glow"
          : "border-border"
      )}
    >
      {tariff.featured && (
        <span className="absolute -top-3 left-6 rounded-full border border-primary/50 bg-background px-3 py-1 font-mono text-[11px] tracking-wide text-primary">
          {servicesContent.featuredBadge}
        </span>
      )}

      <h3 className="text-xl font-bold text-foreground">{tariff.title}</h3>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-3xl font-extrabold tracking-tight text-primary">
          {servicesContent.pricePrefix}{" "}
          {tariff.priceFrom.toLocaleString("ru-RU")}{" "}
          <span className="text-base font-semibold">{tariff.currency}</span>
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground">
          <Clock aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
          {tariff.duration}
        </span>
      </div>

      <div className="mt-6">
        <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          {servicesContent.audienceLabel}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {tariff.audience}
        </p>
      </div>

      <div className="mt-6">
        <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          {servicesContent.includesLabel}
        </p>
        <ul className="mt-3 space-y-2">
          {tariff.includes.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
            >
              <Check
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-8">
        <Button
          asChild
          variant={tariff.featured ? "default" : "outline"}
          className={cn(
            "h-11 w-full font-semibold",
            tariff.featured
              ? "bg-primary text-primary-foreground hover:bg-accent"
              : "border-border bg-background text-foreground hover:border-primary/60 hover:bg-card"
          )}
        >
          <Link href="#contact">
            {servicesContent.cta}
            <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </article>
  );
}

export function ServicesGrid() {
  const { badge, title, description, tariffs } = servicesContent;

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative scroll-mt-24 overflow-hidden border-b border-border bg-background py-16 lg:py-24"
    >
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-muted-foreground sm:text-xs">
            <span className="shadow-dot h-1.5 w-1.5 rounded-full bg-primary" />
            {badge}
          </div>

          <h2
            id="services-title"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            {title.prefix}
            <span className="text-primary">{title.accent}</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {tariffs.map((tariff) => (
            <ServiceCard key={tariff.id} tariff={tariff} />
          ))}
        </div>
      </div>
    </section>
  );
}
