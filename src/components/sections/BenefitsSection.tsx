import {
  Code2,
  MessagesSquare,
  Palette,
  Search,
  ShieldCheck,
  Target,
} from 'lucide-react';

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
  shield: ShieldCheck,
  users: MessagesSquare,
} as const satisfies Record<BenefitIcon, typeof Code2>;

function BenefitItemView({
  item,
  index,
}: {
  item: BenefitItem;
  index: number;
}) {
  const Icon = benefitIcons[item.icon];

  return (
    <li className="border-border border-t pt-6 pb-7 sm:pt-7 sm:pb-8">
      <div className="mb-5 flex items-center justify-between gap-4">
        <Icon
          aria-hidden="true"
          className="text-primary h-6 w-6 stroke-[1.5]"
        />
        <span
          aria-hidden="true"
          className="text-muted-foreground font-mono text-xs tracking-widest"
        >
          / {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="text-foreground text-xl leading-snug font-semibold tracking-[-0.02em]">
        {item.title}
      </h3>
      <p className="text-muted-foreground mt-3 text-[15px] leading-relaxed sm:text-base">
        {item.description}
      </p>
    </li>
  );
}

export function BenefitsSection() {
  const { badge, title, description, items } = benefitsContent;

  return (
    <section
      aria-labelledby="benefits-title"
      className="bg-background relative isolate py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_40%,color-mix(in_oklab,var(--primary)_5%,transparent),transparent_52%)]"
      />
      <div
        id="benefits"
        className="mx-auto grid max-w-6xl scroll-mt-20 items-start gap-10 px-4 sm:px-6 lg:scroll-mt-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-16"
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-primary mb-5 font-mono text-xs tracking-[0.15em]">
            {badge}
          </p>
          <h2
            id="benefits-title"
            className="text-foreground text-[clamp(2.4rem,4.7vw,3.65rem)] leading-[1.08] font-semibold tracking-[-0.045em]"
          >
            {title.prefix}{' '}
            <span className="text-primary block text-balance">{title.accent}</span>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-md text-base leading-relaxed sm:text-lg">
            {description}
          </p>
        </div>
        <ul className="border-border grid gap-x-9 border-b sm:grid-cols-2">
          {items.map((item, index) => (
            <BenefitItemView key={item.id} item={item} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
