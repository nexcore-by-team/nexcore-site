import {
  Camera,
  FileCheck2,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

import {
  AUTO_STANDARDS,
  type AutoStandardIcon,
} from '@/config/demos/auto-service';

const standardIcons: Record<AutoStandardIcon, LucideIcon> = {
  Wrench,
  Camera,
  FileCheck2,
};

export function AutoStandardsSection() {
  return (
    <section
      id="standards"
      className="bg-card border-border scroll-mt-28 border-t py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-primary font-mono text-[11px] font-semibold tracking-[0.22em] uppercase">
            Регламент работ
          </p>
          <h2 className="text-foreground mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Регламент и гарантии техцентра
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            Как устроен каждый заезд в бокс — от момента затяжки болтов до
            документов, которые вы получаете на руки.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {AUTO_STANDARDS.map((standard, index) => {
            const Icon = standardIcons[standard.icon];

            return (
              <article
                key={standard.id}
                className="border-border bg-background hover:border-primary/60 relative flex flex-col overflow-hidden rounded-sm border p-6 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="bg-primary text-primary-foreground flex h-11 w-11 items-center justify-center rounded-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-muted-foreground font-mono text-[10px] tracking-[0.2em]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-foreground mt-5 text-lg leading-snug font-bold">
                  {standard.title}
                </h3>
                <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">
                  {standard.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
