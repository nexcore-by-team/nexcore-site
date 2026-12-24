import { Code2, MessagesSquare, Search, ShieldCheck } from 'lucide-react';

import { SpotlightOverlay } from '@/components/shared/SpotlightOverlay';
import {
  benefitsContent,
  type BenefitIcon,
  type BenefitItem,
} from '@/config/benefits';

const benefitIcons = {
  code: Code2,
  seo: Search,
  shield: ShieldCheck,
  users: MessagesSquare,
} as const satisfies Record<BenefitIcon, typeof Code2>;

function BenefitCard({ item, index }: { item: BenefitItem; index: number }) {
  const Icon = benefitIcons[item.icon];
  const number = String(index + 1).padStart(2, '0');

  return (
    <article className="group border-border bg-card hover:border-brand/50 relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-colors">
      <SpotlightOverlay />

      <span
        aria-hidden="true"
        className="text-subtle-foreground group-hover:text-brand-hover/60 absolute top-5 right-5 font-mono text-xs tracking-wider transition-colors dark:text-muted-foreground/30"
      >
        {number}
      </span>

      <div className="border-brand/20 bg-brand-soft dark:border-border dark:bg-background relative mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border">
        <Icon aria-hidden="true" className="text-brand h-5 w-5" />
      </div>

      <h3 className="text-foreground relative text-lg font-bold tracking-tight">
        {item.title}
      </h3>

      <p className="text-muted-foreground relative mt-2 text-sm leading-relaxed">
        {item.description}
      </p>
    </article>
  );
}

export function BenefitsSection() {
  const { badge, title, description, items } = benefitsContent;

  return (
    <section
      aria-labelledby="benefits-title"
      className="bg-background py-16 lg:py-24"
    >
      <div
        id="benefits"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:scroll-mt-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <div className="border-border bg-card/90 text-muted-foreground mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-wide sm:text-xs lg:mb-5">
            <span className="shadow-dot bg-brand h-1.5 w-1.5 rounded-full" />
            {badge}
          </div>

          <h2
            id="benefits-title"
            className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {title.prefix}
            <span className="text-brand">{title.accent}</span>
          </h2>

          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10">
          {items.map((item, index) => (
            <BenefitCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
