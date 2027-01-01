import { Code2, Palette, Search, Target } from 'lucide-react';

import {
  benefitsContent,
  type BenefitIcon,
  type BenefitItem,
} from '@/config/benefits';

const benefitIcons = {
  target: Target,
  palette: Palette,
  code: Code2,
  seo: Search,
} as const satisfies Record<BenefitIcon, typeof Code2>;

function BenefitItemView({ item }: { item: BenefitItem }) {
  const Icon = benefitIcons[item.icon];

  return (
    <li className="border-border border-t py-4 sm:py-5">
      <div className="mb-2 flex items-center gap-4">
        <Icon
          aria-hidden="true"
          className="text-primary h-6 w-6 stroke-[1.5]"
        />
      </div>
      <h3 className="text-foreground text-xl leading-snug font-semibold tracking-[-0.02em]">
        {item.title}
      </h3>
      <p className="text-muted-foreground mt-1.5 text-base leading-relaxed">
        {item.description}
      </p>
    </li>
  );
}

export function BenefitsSection() {
  const { badge, title, description, items } = benefitsContent;

  return (
    <section
      id="benefits"
      aria-labelledby="benefits-title"
      className="section-anchor bg-background relative isolate py-10 sm:py-14 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_40%,color-mix(in_oklab,var(--primary)_5%,transparent),transparent_52%)]"
      />
      <div className="mx-auto grid max-w-6xl items-start gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-primary mb-3 font-mono text-xs tracking-[0.15em]">
            {badge}
          </p>
          <h2
            id="benefits-title"
            className="text-foreground text-[clamp(2.4rem,4.7vw,3.65rem)] leading-[1.08] font-semibold tracking-[-0.045em]"
          >
            {title.prefix}{' '}
            <span className="text-primary block text-balance">
              {title.accent}
            </span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md text-base leading-relaxed sm:text-lg">
            {description}
          </p>
        </div>
        <ul className="border-border grid gap-x-9 border-b sm:grid-cols-2">
          {items.map((item) => (
            <BenefitItemView key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
}
