import { ScrollToContactButton } from '@/components/shared/ScrollToContactButton';
import { servicesContent, type ServiceTariff } from '@/config/services';
import { Price, Includes } from './services/ServiceDetails';

function ServiceCard({ tariff }: { tariff: ServiceTariff }) {
  return (
    <article
      aria-labelledby={`service-${tariff.id}-title`}
      className="border-border bg-card flex min-w-0 flex-col rounded-xl border p-5 sm:p-6"
    >
      <h3
        id={`service-${tariff.id}-title`}
        className="text-foreground text-[clamp(1.35rem,2.5vw,1.75rem)] leading-snug font-semibold tracking-tight"
      >
        {tariff.title}
      </h3>
      <div className="mt-3">
        <Price tariff={tariff} />
      </div>
      <p className="text-muted-foreground mt-3 text-base leading-relaxed">
        {tariff.audience}
      </p>
      <div className="border-border mt-4 flex-1 border-t pt-4">
        <p className="text-muted-foreground mb-2 text-xs font-medium tracking-wider uppercase">
          {servicesContent.includesLabel}
        </p>
        <Includes tariff={tariff} />
      </div>
      <div className="mt-5">
        <ScrollToContactButton
          label={tariff.cta}
          highlighted={tariff.featured}
          service={tariff.formService}
        />
      </div>
    </article>
  );
}

function IntegrationRow({ tariff }: { tariff: ServiceTariff }) {
  return (
    <article
      aria-labelledby={`service-${tariff.id}-title`}
      className="border-border mt-5 grid items-start gap-4 border-y py-5 lg:grid-cols-[1fr_1fr_minmax(0,0.7fr)] lg:gap-6"
    >
      <div>
        <h3
          id={`service-${tariff.id}-title`}
          className="text-xl font-semibold tracking-tight sm:text-2xl"
        >
          {tariff.title}
        </h3>
        <p className="text-muted-foreground mt-2 text-base leading-relaxed">
          {tariff.audience}
        </p>
        <div className="mt-3 lg:hidden">
          <Price tariff={tariff} />
        </div>
      </div>
      <Includes tariff={tariff} />
      <div className="grid gap-3">
        <div className="hidden lg:block">
          <Price tariff={tariff} />
        </div>
        <ScrollToContactButton
          label={tariff.cta}
          service={tariff.formService}
        />
      </div>
    </article>
  );
}

export function ServicesGrid() {
  const { badge, title, description, tariffs } = servicesContent;
  const [landing, multipage, integrations] = tariffs;

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-anchor section-light bg-background text-foreground py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 grid items-end gap-3 lg:mb-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="text-primary mb-3 font-mono text-xs tracking-[0.15em]">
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
          <p className="text-muted-foreground max-w-md text-base leading-relaxed sm:text-lg">
            {description}
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <ServiceCard tariff={landing} />
          <ServiceCard tariff={multipage} />
        </div>
        <IntegrationRow tariff={integrations} />
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
          {servicesContent.scopeNote}
        </p>
      </div>
    </section>
  );
}
