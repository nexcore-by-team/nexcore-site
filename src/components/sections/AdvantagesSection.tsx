import { Code2, MessagesSquare, Search, ShieldCheck } from 'lucide-react';

import {
  advantagesContent,
  type AdvantageIcon,
  type AdvantageItem,
} from '@/config/advantages';

const advantageIcons = {
  code: Code2,
  seo: Search,
  shield: ShieldCheck,
  users: MessagesSquare,
} as const satisfies Record<AdvantageIcon, typeof Code2>;

function AdvantageCard({ item }: { item: AdvantageItem }) {
  const Icon = advantageIcons[item.icon];

  return (
    <article className="border-border bg-card hover:border-primary/50 rounded-2xl border p-6 transition-colors">
      <div className="border-border bg-background mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border">
        <Icon aria-hidden="true" className="text-primary h-5 w-5" />
      </div>

      <h3 className="text-foreground text-lg font-bold tracking-tight">
        {item.title}
      </h3>

      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
        {item.description}
      </p>
    </article>
  );
}

export function AdvantagesSection() {
  const { badge, title, description, items } = advantagesContent;

  return (
    <section
      aria-labelledby="advantages-title"
      className="border-border bg-background border-b py-16 lg:py-24"
    >
      <div
        id="advantages"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:scroll-mt-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <div className="border-border bg-card/90 text-muted-foreground mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-wide sm:text-xs">
            <span className="shadow-dot bg-primary h-1.5 w-1.5 rounded-full" />
            {badge}
          </div>

          <h2
            id="advantages-title"
            className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {title.prefix}
            <span className="text-primary">{title.accent}</span>
          </h2>

          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <AdvantageCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
