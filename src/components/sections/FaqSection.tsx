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
      aria-labelledby="faq-title"
      className="section-light bg-background text-foreground py-16 lg:py-24"
    >
      <div
        id="faq"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:scroll-mt-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-primary mb-5 font-mono text-xs tracking-[0.15em]">
            {badge}
          </p>

          <h2
            id="faq-title"
            className="text-foreground text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-0.045em]"
          >
            {title.prefix}
            <span className="text-primary">{title.accent}</span>
          </h2>

          <p className="text-muted-foreground mx-auto mt-5 max-w-lg text-base leading-relaxed sm:text-lg">
            {description}
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue={items[0].id}
          className="mx-auto mt-10 max-w-3xl border-t border-border lg:mt-14"
        >
          {items.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className={`border-b border-border ${styles.item}`}
            >
              <AccordionTrigger className="text-foreground hover:text-primary data-[state=open]:text-primary **:data-[slot=accordion-trigger-icon]:text-primary! **:data-[slot=accordion-trigger-icon]:size-5! items-center gap-5 rounded-none py-5 text-left text-base leading-snug font-medium hover:no-underline motion-reduce:transition-none sm:py-6 sm:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent
                forceMount
                className={styles.panel}
              >
                <div className={styles.clip}>
                  <p className="text-muted-foreground max-w-2xl pr-8 pb-6 text-[15px] leading-relaxed sm:text-base">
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
