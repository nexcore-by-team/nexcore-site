'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface ShakeOnErrorProps {
  hasError: boolean;
  trigger: number;
  className?: string;
  children: ReactNode;
}

export function ShakeOnError({
  hasError,
  trigger,
  className,
  children,
}: ShakeOnErrorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prevTrigger = useRef(trigger);

  useEffect(() => {
    if (trigger === prevTrigger.current) return;
    prevTrigger.current = trigger;

    if (!hasError) return;
    const el = ref.current;
    if (!el) return;

    el.classList.remove('animate-form-shake');
    void el.offsetWidth;
    el.classList.add('animate-form-shake');
  }, [trigger, hasError]);

  return (
    <div
      ref={ref}
      className={className}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.classList.remove('animate-form-shake');
        }
      }}
    >
      {children}
    </div>
  );
}
