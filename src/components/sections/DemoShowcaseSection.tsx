import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ExternalLink } from 'lucide-react';

import { SpotlightOverlay } from '@/components/shared/SpotlightOverlay';
import { ContactLink } from '@/components/shared/ContactLink';
import { Button } from '@/components/ui/button';
import {
  DEMO_SHOWCASE_ITEMS,
  type DemoShowcaseItem,
} from '@/config/demo-showcase';

function DemoCard({ item }: { item: DemoShowcaseItem }) {
  return (
    <article className="group border-border bg-card hover:border-brand/50 relative flex h-full flex-col overflow-hidden rounded-2xl border transition-colors">
      <SpotlightOverlay />

      <div className="border-border bg-background relative aspect-[4/3] overflow-hidden border-b">
        <Image
          src={item.previewImage}
          alt={item.previewAlt}
          width={item.previewWidth}
          height={item.previewHeight}
          unoptimized
          sizes="(min-width: 768px) 33vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="border-brand/50 bg-brand-soft/90 text-brand dark:bg-background/90 absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase backdrop-blur">
          <span
            aria-hidden="true"
            className="shadow-dot bg-brand h-1.5 w-1.5 rounded-full"
          />
          {item.badge}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-6">
        <p className="text-brand font-mono text-[11px] tracking-wider uppercase">
          {item.niche}
        </p>
        <h3 className="text-foreground mt-2 text-xl font-bold tracking-tight">
          {item.title}
        </h3>
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
          {item.description}
        </p>

        <ul className="text-muted-foreground mt-4 mb-6 space-y-2 text-sm">
          {item.features.map((feature) => (
            <li key={feature} className="flex gap-2.5 leading-relaxed">
              <CheckCircle2
                aria-hidden="true"
                className="text-brand mt-0.5 h-4 w-4 shrink-0"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="border-border mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-5">
          <Button asChild size="lg" className="flex-1 whitespace-nowrap">
            <Link href={item.href} target="_blank" rel="noopener noreferrer">
              Открыть демо
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <ContactLink className="text-muted-foreground hover:text-brand-hover inline-flex h-10 items-center text-sm font-medium whitespace-nowrap underline-offset-4 transition-colors hover:underline">
            Заказать похожий
          </ContactLink>
        </div>
      </div>
    </article>
  );
}

export function DemoShowcaseSection() {
  return (
    <section
      aria-labelledby="demo-showcase-title"
      className="bg-background relative overflow-hidden py-16 lg:py-24"
    >
      <div className="bg-tech-grid pointer-events-none absolute inset-0 -z-20" />
      <div className="bg-brand/10 pointer-events-none absolute top-0 left-1/2 -z-10 h-[360px] w-[560px] -translate-x-1/2 rounded-full blur-[130px]" />

      <div
        id="demos"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:scroll-mt-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="border-border bg-card/90 text-muted-foreground mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-wide sm:text-xs">
            <span className="shadow-dot bg-brand h-1.5 w-1.5 rounded-full" />
            [ ИНТЕРАКТИВНЫЕ ПРОТОТИПЫ ]
          </div>

          <h2
            id="demo-showcase-title"
            className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Примеры нишевых решений —{' '}
            <span className="text-brand">покликайте вживую</span>
          </h2>

          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            Это не скриншоты и не кейсы реальных клиентов, а рабочие прототипы
            NEXCORE: калькуляторы, фильтры, пошаговые формы записи и мгновенный
            расчёт стоимости. Откройте любое демо в новой вкладке и проверьте
            сценарий сами.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEMO_SHOWCASE_ITEMS.map((item) => (
            <DemoCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
