import {
  ClipboardList,
  Code2,
  FileSignature,
  Palette,
  Rocket,
} from 'lucide-react';

import { SpotlightOverlay } from '@/components/shared/SpotlightOverlay';
import {
  processContent,
  type ProcessStep,
  type ProcessStepIcon,
} from '@/config/process';
import { cn } from '@/lib/utils';

const processIcons = {
  brief: ClipboardList,
  estimate: FileSignature,
  design: Palette,
  development: Code2,
  launch: Rocket,
} as const satisfies Record<ProcessStepIcon, typeof ClipboardList>;

function ProcessCard({ step, index }: { step: ProcessStep; index: number }) {
  const Icon = processIcons[step.icon];
  const number = String(index + 1).padStart(2, '0');

  return (
    <article
      className={cn(
        'group border-border bg-card hover:border-primary/50 relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-colors lg:col-span-2',
        index === 3 && 'lg:col-start-2'
      )}
    >
      <SpotlightOverlay />

      <span
        aria-hidden="true"
        className="text-muted-foreground/30 group-hover:text-primary/60 absolute top-5 right-5 font-mono text-xs tracking-wider transition-colors"
      >
        {number}
      </span>

      <div className="border-border bg-background relative mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border">
        <Icon aria-hidden="true" className="text-primary h-5 w-5" />
      </div>

      <h3 className="text-foreground relative text-lg font-bold tracking-tight">
        {step.title}
      </h3>

      <p className="text-muted-foreground relative mt-2 text-sm leading-relaxed">
        {step.description}
      </p>
    </article>
  );
}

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

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-6">
          {steps.map((step, index) => (
            <ProcessCard key={step.id} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
