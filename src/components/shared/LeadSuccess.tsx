'use client';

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

  return (
    <div
      role="status"
      aria-live="polite"
      className="success-in flex flex-col items-center py-2 text-center"
    >
      <div className="success-pop success-glow border-primary/50 bg-primary/10 relative mb-4 flex h-16 w-16 items-center justify-center rounded-full border">
        <Check className="text-primary h-8 w-8" strokeWidth={2.5} />
        <Send className="plane-fly text-primary absolute -top-2 -right-2 h-5 w-5" />
      </div>

      <h2 className="text-foreground text-xl font-bold sm:text-2xl">
        {success.title}
      </h2>

      <p className="text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed">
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
          className="border-border bg-card/60 text-foreground hover:border-primary hover:bg-primary/20 dark:border-border dark:bg-card/60 dark:hover:border-primary dark:hover:bg-primary/20 w-full cursor-pointer transition-colors duration-200 hover:text-white sm:w-auto dark:hover:text-white"
        >
          {success.againLabel}
        </Button>

        <Button asChild size="lg" className="w-full cursor-pointer sm:w-auto">
          <Link
            href={siteConfig.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send className="mr-2 h-4 w-4" />
            {success.telegramLabel}
          </Link>
        </Button>
      </div>
    </div>
  );
}
