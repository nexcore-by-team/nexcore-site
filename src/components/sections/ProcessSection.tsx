import { Check } from 'lucide-react';

import { processContent } from '@/config/process';

export function ProcessSection() {
  const { badge, title, description, steps } = processContent;

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="section-anchor section-light bg-background text-foreground py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-8 max-w-3xl lg:mb-10 lg:text-center">
          <p className="text-primary mb-3 font-mono text-xs tracking-[0.15em]">
            {badge}
          </p>
          <h2
            id="process-title"
            className="text-foreground text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
          >
            {title.prefix}
            <span className="text-primary">{title.accent}</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl text-base leading-relaxed sm:text-lg lg:mx-auto">
            {description}
          </p>
        </div>
        <ol className="grid gap-0 lg:grid-cols-5 lg:gap-5">
          {steps.map((step, index) => (
            <li
              key={step.id}
              className="group before:bg-primary/80 relative flex min-w-0 flex-col pb-6 pl-12 before:absolute before:top-4 before:-bottom-4 before:left-[15px] before:w-0.5 last:pb-0 last:before:hidden lg:pb-0 lg:pl-0 lg:before:top-[15px] lg:before:bottom-auto lg:before:left-4 lg:before:h-0.5 lg:before:w-[calc(100%+1.25rem)]"
            >
              <span
                aria-hidden="true"
                className="border-primary bg-background text-primary group-last:bg-primary group-last:text-primary-foreground absolute top-0 left-0 z-10 inline-flex size-8 items-center justify-center rounded-full border font-mono text-xs font-semibold lg:relative lg:mb-4"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="group-last:text-primary text-xl leading-snug font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="text-muted-foreground mt-1.5 text-base leading-relaxed lg:mb-4">
                {step.description}
              </p>
              <p className="text-primary mt-2 flex items-start gap-2 text-sm leading-snug font-semibold lg:mt-auto">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0"
                  strokeWidth={2.5}
                />
                <span>
                  <span className="sr-only">
                    {processContent.resultLabel}:{' '}
                  </span>
                  {step.result}
                </span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
