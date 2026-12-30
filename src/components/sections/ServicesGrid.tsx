import { Check, Clock } from 'lucide-react';

import { ScrollToContactButton } from '@/components/shared/ScrollToContactButton';
import { servicesContent, type ServiceTariff } from '@/config/services';

function ServiceRow({
  tariff,
  index,
}: {
  tariff: ServiceTariff;
  index: number;
}) {
  return (
    <article
      aria-labelledby={`service-${tariff.id}-title`}
      className="border-border grid gap-6 border-t py-9 sm:py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)_minmax(0,0.78fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-6 xl:gap-x-14"
    >
      <div className="lg:row-span-2">
        <div className="mb-5 flex flex-wrap items-center gap-4">
          <span
            aria-hidden="true"
            className="text-primary font-mono text-xs tracking-widest"
          >
            / {String(index + 1).padStart(2, '0')}
          </span>
          {tariff.featured && (
            <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-semibold">
              {servicesContent.featuredBadge}
            </span>
          )}
        </div>
        <h3
          id={`service-${tariff.id}-title`}
          className="text-foreground max-w-sm text-[clamp(1.55rem,2.6vw,2rem)] leading-tight font-semibold tracking-[-0.035em]"
        >
          {tariff.title}
        </h3>
        <p className="text-muted-foreground mt-4 max-w-sm text-base leading-relaxed">
          {tariff.audience}
        </p>
      </div>

      <div className="lg:col-start-3 lg:row-start-1">
        <p className="text-foreground flex flex-wrap items-baseline gap-2 leading-none">
          <span className="text-muted-foreground text-base">
            {servicesContent.pricePrefix}
          </span>
          <span className="text-[clamp(2.4rem,3.5vw,3rem)] font-semibold tracking-[-0.06em] tabular-nums">
            {tariff.priceFrom.toLocaleString('ru-RU')}
          </span>
          <span className="text-muted-foreground text-base font-semibold">
            {tariff.currency}
          </span>
        </p>
        <span className="text-muted-foreground mt-3 inline-flex items-center gap-2 text-sm">
          <Clock aria-hidden="true" className="text-primary h-4 w-4" />
          {tariff.duration}
        </span>
      </div>

      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-0.5">
        <p className="text-muted-foreground mb-4 font-mono text-xs tracking-widest uppercase">
          {servicesContent.includesLabel}
        </p>
        <ul className="space-y-2.5">
          {tariff.includes.map((item) => (
            <li
              key={item}
              className="text-foreground flex items-start gap-3 text-sm leading-relaxed sm:text-[15px]"
            >
              <Check
                aria-hidden="true"
                className="text-primary mt-0.5 h-4 w-4 shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-1 lg:col-start-3 lg:row-start-2 lg:mt-0 lg:self-end">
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
      className="section-light bg-background text-foreground py-16 lg:py-24"
    >
      <div
        id="services"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:scroll-mt-24"
      >
        <div className="mb-10 grid items-end gap-5 lg:mb-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-primary mb-5 font-mono text-xs tracking-[0.15em]">
              {badge}
            </p>
            <h2
              id="services-title"
              className="text-foreground text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
            >
              {title.prefix}
              <span className="text-primary">{title.accent}</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-base leading-relaxed sm:text-lg lg:pb-1">
            {description}
          </p>
        </div>

        <div className="border-border border-b">
          {tariffs.map((tariff, index) => (
            <ServiceRow key={tariff.id} tariff={tariff} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
