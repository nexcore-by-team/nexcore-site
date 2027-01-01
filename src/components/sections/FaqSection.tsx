import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqContent, type FaqItem } from '@/config/faq';
import styles from './FaqSection.module.css';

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
      className="section-anchor section-light bg-background text-foreground py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl lg:text-center">
          <p className="text-primary mb-3 font-mono text-xs tracking-[0.15em]">
            {badge}
          </p>

          <h2
            id="faq-title"
            className="text-foreground text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
          >
            {title.prefix}
            <span className="text-primary">{title.accent}</span>
          </h2>

          <p className="text-muted-foreground mt-3 max-w-lg text-base leading-relaxed sm:text-lg lg:mx-auto">
            {description}
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="border-border mx-auto mt-6 max-w-3xl border-t lg:mt-8"
        >
          {items.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className={`border-border border-b ${styles.item}`}
            >
              <AccordionTrigger className="text-foreground hover:text-primary data-[state=open]:text-primary **:data-[slot=accordion-trigger-icon]:text-primary! items-center gap-5 rounded-none py-4 text-left text-base leading-snug font-medium hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5! motion-reduce:transition-none sm:py-4 sm:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent forceMount className={styles.panel}>
                <div className={styles.clip}>
                  <p className="text-muted-foreground max-w-2xl pr-4 pb-4 text-[15px] leading-relaxed sm:text-base">
                    {item.answer}
                  </p>
                </div>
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
