'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Check, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { heroContent } from '@/config/hero';
import { siteConfig } from '@/config/site';

interface LeadSuccessProps {
  leadId?: string;
  onReset: () => void;
}

export function LeadSuccess({ leadId, onReset }: LeadSuccessProps) {
  const { success } = heroContent.form;
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="success-in flex flex-col items-center py-2 text-center">
      <div className="success-pop success-glow border-primary/50 bg-primary/10 relative mb-4 flex h-16 w-16 items-center justify-center rounded-full border">
        <Check
          aria-hidden="true"
          className="text-primary h-8 w-8"
          strokeWidth={2.5}
        />
        <Send
          aria-hidden="true"
          className="plane-fly text-primary absolute -top-2 -right-2 h-5 w-5"
        />
      </div>

      <h3
        ref={titleRef}
        tabIndex={-1}
        aria-describedby="lead-success-description"
        className="text-foreground text-xl font-bold focus:outline-none sm:text-2xl"
      >
        {success.title}
      </h3>

      <p
        id="lead-success-description"
        className="text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed"
      >
        {success.description}
      </p>

      {leadId && (
        <p className="text-muted-foreground mt-3 font-mono text-xs">
          {success.leadIdLabel} <span className="text-primary">{leadId}</span>
        </p>
      )}

      <div className="mt-6 flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
        <Button
          type="button"
          size="lg"
          variant="outline"
          onClick={onReset}
          className="border-border bg-card/60 text-foreground hover:border-primary hover:bg-primary/20 dark:border-border dark:bg-card/60 dark:hover:border-primary dark:hover:bg-primary/20 hover:text-foreground min-h-11 w-full cursor-pointer transition-colors duration-200 sm:w-auto"
        >
          {success.againLabel}
        </Button>

        <Button
          asChild
          size="lg"
          variant="outline"
          className="text-primary border-primary/40 min-h-11 w-full cursor-pointer sm:w-auto"
        >
          <Link
            href={siteConfig.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send aria-hidden="true" className="mr-2 h-4 w-4" />
            {success.telegramLabel}
          </Link>
        </Button>
      </div>
    </div>
  );
}
