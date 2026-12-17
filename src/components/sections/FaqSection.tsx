import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqContent, type FaqItem } from '@/config/faq';

interface FaqJsonLd {
  readonly '@context': 'https://schema.org';
  readonly '@type': 'FAQPage';
  readonly mainEntity: readonly {
    readonly '@type': 'Question';
    readonly name: string;
    readonly acceptedAnswer: {
      readonly '@type': 'Answer';
      readonly text: string;
    };
  }[];
}

function buildFaqJsonLd(items: readonly FaqItem[]): FaqJsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function FaqSection() {
  const { badge, title, description, items } = faqContent;
  const jsonLd = JSON.stringify(buildFaqJsonLd(items)).replace(/</g, '\\u003c');

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-background scroll-mt-20 py-16 lg:scroll-mt-24 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="border-border bg-card/90 text-muted-foreground mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-wide sm:text-xs lg:mb-5">
            <span className="shadow-dot bg-primary h-1.5 w-1.5 rounded-full" />
            {badge}
          </div>

          <h2
            id="faq-title"
            className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {title.prefix}
            <span className="text-primary">{title.accent}</span>
          </h2>

          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            {description}
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue={items[0].id}
          className="mx-auto mt-8 max-w-3xl gap-3 lg:mt-10"
        >
          {items.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="border-border bg-card hover:border-primary/50 data-[state=open]:border-primary/50 rounded-2xl border px-5 transition-colors sm:px-6"
            >
              <AccordionTrigger className="text-foreground hover:text-primary **:data-[slot=accordion-trigger-icon]:text-primary! py-5 text-base font-semibold hover:no-underline sm:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 text-sm leading-relaxed sm:text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
    </section>
  );
}
