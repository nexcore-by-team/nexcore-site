import { processContent } from '@/config/process';

export function ProcessSection() {
  const { badge, title, description, steps } = processContent;

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="bg-background scroll-mt-20 py-16 lg:scroll-mt-24 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="border-border bg-card/90 text-muted-foreground mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-wide sm:text-xs lg:mb-5">
            <span className="shadow-dot bg-primary h-1.5 w-1.5 rounded-full" />
            {badge}
          </div>

          <h2
            id="process-title"
            className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {title.prefix}
            <span className="text-primary">{title.accent}</span>
          </h2>

          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            {description}
          </p>
        </div>

        {/* Desktop: горизонтальный пайплайн */}
        <div className="relative mt-12 hidden lg:block">
          <div
            aria-hidden="true"
            className="via-primary/30 absolute inset-x-0 top-[18px] h-px bg-gradient-to-r from-transparent to-transparent"
          />
          <ol className="relative grid grid-cols-5 gap-6">
            {steps.map((step, index) => (
              <li key={step.id} className="group text-center">
                <span className="border-primary/30 bg-background text-primary group-hover:border-primary group-hover:shadow-dot group-hover:bg-primary/10 relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs transition-all">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-foreground mt-4 text-sm font-bold lg:text-base">
                  {step.title}
                </h3>
                <p className="text-muted-foreground mt-2 text-xs leading-relaxed xl:text-sm">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile/tablet: вертикальный таймлайн */}
        <ol className="mt-10 flex flex-col gap-8 lg:hidden">
          {steps.map((step, index) => (
            <li key={step.id} className="relative flex gap-4">
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="bg-primary/25 absolute top-9 left-[17px] h-[calc(100%-0.25rem)] w-px"
                />
              )}
              <span className="border-primary/30 bg-background text-primary relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-foreground text-base font-bold">
                  {step.title}
                </h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
