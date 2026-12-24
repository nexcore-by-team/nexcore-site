import Image from 'next/image';

import { AUTO_VISUALS } from '@/config/demos/auto-service';

export function AutoVisualCallouts() {
  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      {AUTO_VISUALS.map((visual) => (
        <article
          key={visual.id}
          className="group border-border bg-card hover:border-primary/50 overflow-hidden rounded-sm border transition-colors"
        >
          <div className="border-border relative aspect-[10/7] overflow-hidden border-b">
            <Image
              src={visual.image}
              alt={visual.imageAlt}
              width={visual.imageWidth}
              height={visual.imageHeight}
              sizes="(min-width: 1024px) 50vw, 100vw"
              unoptimized
              className="h-full w-full object-cover"
            />
            <span className="bg-background/85 border-border text-primary absolute top-4 left-4 rounded-sm border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase backdrop-blur">
              {visual.eyebrow}
            </span>
          </div>

          <div className="p-6">
            <h3 className="text-foreground text-xl leading-snug font-bold">
              {visual.title}
            </h3>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              {visual.description}
            </p>
            <dl className="border-border mt-5 grid grid-cols-2 gap-4 border-t pt-4">
              {visual.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-muted-foreground font-mono text-[10px] tracking-[0.14em] uppercase">
                    {stat.label}
                  </dt>
                  <dd className="text-primary mt-1 font-mono text-base font-bold">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      ))}
    </div>
  );
}
