import { ArrowDownRight, Check } from 'lucide-react';

import { processContent } from '@/config/process';
import styles from './ProcessSection.module.css';

export function ProcessSection() {
  const { badge, title, description, resultLabel, steps } = processContent;

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="section-anchor chapter-screen section-light bg-background text-foreground py-16 lg:py-24"
    >
      <div
        className="mx-auto w-full max-w-6xl px-4 sm:px-6"
      >
        <div className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
          <p className="text-primary mb-5 font-mono text-xs tracking-[0.15em]">
            {badge}
          </p>
          <h2
            id="process-title"
            className="text-foreground text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
          >
            {title.prefix}
            <span className="text-primary">{title.accent}</span>
          </h2>
          <p className="text-muted-foreground mx-auto mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
            {description}
          </p>
        </div>

        <ol className={styles.roadmap}>
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            return (
              <li key={step.id} className={styles.step}>
                <span aria-hidden="true" className={styles.number}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-foreground text-xl leading-snug font-semibold tracking-[-0.025em]">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-[15px] leading-relaxed">
                  {step.description}
                </p>
                <div className={styles.result}>
                  <p className="text-muted-foreground mb-1.5 font-mono text-[10px] tracking-widest uppercase">
                    {resultLabel}
                  </p>
                  <p className="text-primary flex items-start gap-1.5 text-sm leading-snug font-semibold">
                    {isLast ? (
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0"
                      />
                    ) : (
                      <ArrowDownRight
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0"
                      />
                    )}
                    {step.result}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
