import { processContent } from '@/config/process';

export function ProcessSection() {
  const { badge, title, description, steps } = processContent;

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="bg-background scroll-mt-20 py-16 lg:scroll-mt-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="mx-auto max-w-2xl text-center lg:sticky lg:top-28 lg:col-span-5 lg:mx-0 lg:text-left">
            <div className="border-border bg-card/90 text-muted-foreground mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-wide sm:text-xs lg:mb-5">
              <span className="shadow-dot bg-brand h-1.5 w-1.5 rounded-full" />
              {badge}
            </div>

            <h2
              id="process-title"
              className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              {title.prefix}
              <span className="text-brand">{title.accent}</span>
            </h2>

            <p className="text-muted-foreground mt-4 text-base leading-relaxed">
              {description}
            </p>
          </div>

          <ol className="lg:col-span-7 flex flex-col">
            {steps.map((step, index) => {
              const isLast = index === steps.length - 1;
              return (
                <li
                  key={step.id}
                  className="group relative flex gap-5 pb-8 last:pb-0 sm:gap-6 sm:pb-10"
                >
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="from-brand/40 via-border to-border absolute top-11 bottom-0 left-[21px] w-px bg-gradient-to-b"
                    />
                  )}

                  <span className="border-brand/35 bg-brand-soft text-brand group-hover:border-brand group-hover:bg-brand-soft dark:bg-card dark:group-hover:bg-primary/10 group-hover:shadow-[0_0_16px_-2px_rgba(9,9,11,0.04)] dark:group-hover:shadow-[0_0_16px_-2px_rgba(0,240,255,0.45)] relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-mono text-sm font-bold transition-all duration-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="pt-1.5">
                    <h3 className="text-foreground group-hover:text-brand-hover text-lg font-bold tracking-tight transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
