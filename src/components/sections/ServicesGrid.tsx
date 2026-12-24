import { Check, Clock } from 'lucide-react';

import { ScrollToContactButton } from '@/components/shared/ScrollToContactButton';
import { servicesContent, type ServiceTariff } from '@/config/services';
import { cn } from '@/lib/utils';
import { SpotlightOverlay } from '@/components/shared/SpotlightOverlay';

function ServiceCard({ tariff }: { tariff: ServiceTariff }) {
  return (
    <article
      className={cn(
        'group bg-card hover:border-brand/50 relative flex h-full flex-col rounded-2xl border p-6 transition-colors sm:p-8 lg:p-6 xl:p-8',
        tariff.featured
          ? 'shadow-glow border-brand from-brand/10 via-card to-card bg-gradient-to-b dark:border-primary/50'
          : 'border-border',
      )}
    >
      <SpotlightOverlay intensity={tariff.featured ? 0.06 : 0.1} />

      {tariff.featured && (
        <span className="border-brand/50 bg-brand-soft text-brand dark:bg-background absolute -top-3 left-6 z-10 rounded-full border px-3 py-1 font-mono text-[11px] tracking-wide">
          {servicesContent.featuredBadge}
        </span>
      )}

      <h3 className="text-foreground relative text-xl font-bold tracking-tight lg:text-lg xl:text-[19px]">
        {tariff.title}
      </h3>

      <div className="relative mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-2 xl:gap-x-3">
        <p className="text-brand text-2xl font-extrabold tracking-tight whitespace-nowrap sm:text-3xl lg:text-[26px] xl:text-3xl">
          {servicesContent.pricePrefix}{' '}
          {tariff.priceFrom.toLocaleString('ru-RU')}{' '}
          <span className="text-sm font-semibold xl:text-base">
            {tariff.currency}
          </span>
        </p>
        <span className="border-border bg-muted text-muted-foreground dark:bg-background inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs whitespace-nowrap">
          <Clock aria-hidden="true" className="text-brand h-3.5 w-3.5" />
          {tariff.duration}
        </span>
      </div>

      <div className="relative mt-6">
        <p className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase">
          {servicesContent.audienceLabel}
        </p>
        <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed lg:min-h-[4.5rem]">
          {tariff.audience}
        </p>
      </div>

      <div className="relative mt-6 flex-1">
        <p className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase">
          {servicesContent.includesLabel}
        </p>
        <ul className="mt-3 space-y-2">
          {tariff.includes.map((item) => (
            <li
              key={item}
              className="text-muted-foreground flex gap-2 text-sm leading-relaxed"
            >
              <Check
                aria-hidden="true"
                className="text-brand mt-0.5 h-4 w-4 shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto pt-8">
        <ScrollToContactButton
          label={tariff.cta}
          highlighted={tariff.featured}
          service={tariff.formService}
        />
      </div>
    </article>
  );
}

export function ServicesGrid() {
  const { badge, title, description, tariffs } = servicesContent;

  return (
    <section
      aria-labelledby="services-title"
      className="bg-background py-16 lg:py-24"
    >
      <div
        id="services"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:scroll-mt-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <div className="border-border bg-card/80 text-muted-foreground mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-wide sm:text-xs">
            <span className="shadow-dot bg-brand h-1.5 w-1.5 rounded-full" />
            {badge}
          </div>

          <h2
            id="services-title"
            className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {title.prefix}
            <span className="text-brand">{title.accent}</span>
          </h2>

          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3 lg:gap-6">
          {tariffs.map((tariff) => (
            <ServiceCard key={tariff.id} tariff={tariff} />
          ))}
        </div>
      </div>
    </section>
  );
}
