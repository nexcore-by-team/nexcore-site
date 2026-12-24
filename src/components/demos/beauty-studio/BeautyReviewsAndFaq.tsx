import { Plus, Quote, Star } from 'lucide-react';

import { BEAUTY_FAQ, BEAUTY_REVIEWS } from '@/config/demos/beauty-studio';
import { buildBeautyJsonLd } from '@/lib/demos/beauty-jsonld';
import { BeautyFooter } from './BeautyFooter';

export function BeautyReviewsAndFaq() {
  const jsonLd = JSON.stringify(buildBeautyJsonLd()).replace(/</g, '\\u003c');

  return (
    <>
      <section id="reviews" className="bg-muted scroll-mt-28 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
              Отзывы гостей
            </p>
            <h2 className="text-foreground mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Слова, которые хочется сохранить
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BEAUTY_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="border-border bg-background flex flex-col rounded-3xl border p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <Quote className="text-accent h-5 w-5" aria-hidden="true" />
                  <span
                    className="flex items-center gap-0.5"
                    aria-label="Оценка 5 из 5"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        className="fill-accent text-accent h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                </div>
                <blockquote className="text-foreground mt-4 flex-1 text-sm leading-relaxed">
                  «{review.text}»
                </blockquote>
                <figcaption className="border-border mt-5 border-t pt-4">
                  <p className="text-foreground text-sm font-semibold">
                    {review.author}
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    {review.service} · {review.date}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-background scroll-mt-28 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
              Вопросы и ответы
            </p>
            <h2 className="text-foreground mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Перед визитом в LUMIÈRE
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {BEAUTY_FAQ.map((item) => (
              <details
                key={item.id}
                className="group border-border bg-muted open:bg-background rounded-2xl border px-5 sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-foreground text-base font-medium sm:text-lg">
                    {item.question}
                  </h3>
                  <Plus
                    className="text-accent h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-muted-foreground pb-5 text-sm leading-relaxed sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <BeautyFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
    </>
  );
}
