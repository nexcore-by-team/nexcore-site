import { Plus } from 'lucide-react';

import { AUTO_FAQ } from '@/config/demos/auto-service';
import { buildAutoJsonLd } from '@/lib/demos/auto-jsonld';
import { AutoFooter } from './AutoFooter';

export function AutoFaqAndFooter() {
  const jsonLd = JSON.stringify(buildAutoJsonLd()).replace(/</g, '\\u003c');

  return (
    <>
      <section
        id="faq"
        className="bg-background scroll-mt-28 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-primary font-mono text-[11px] font-semibold tracking-[0.22em] uppercase">
              Перед заездом
            </p>
            <h2 className="text-foreground mt-3 text-3xl font-black tracking-tight uppercase sm:text-4xl lg:text-5xl">
              Вопросы, которые задают мастерам
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed">
              Гарантия, запчасти, хранение шин и оплата — коротко и без мелкого
              шрифта. Остальные детали зафиксируем в заказ-наряде до начала
              работ.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {AUTO_FAQ.map((item) => (
              <details
                key={item.id}
                className="group border-border bg-card open:border-primary/50 rounded-sm border px-5 transition-colors sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-foreground text-base font-bold sm:text-lg">
                    {item.question}
                  </h3>
                  <Plus
                    className="text-primary h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-muted-foreground max-w-3xl pb-5 text-sm leading-relaxed sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <AutoFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
    </>
  );
}
