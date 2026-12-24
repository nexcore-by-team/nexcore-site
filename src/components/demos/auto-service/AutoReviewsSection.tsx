import { Car, Quote, Star } from 'lucide-react';

import { AUTO_REVIEWS } from '@/config/demos/auto-service';

export function AutoReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-card border-border scroll-mt-28 border-t py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-primary font-mono text-[11px] font-semibold tracking-[0.22em] uppercase">
            Отзывы водителей
          </p>
          <h2 className="text-foreground mt-3 text-3xl font-black tracking-tight uppercase sm:text-4xl lg:text-5xl">
            Что говорят после заезда в бокс
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {AUTO_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="border-border bg-background flex flex-col rounded-sm border p-6"
            >
              <div className="flex items-center justify-between">
                <Quote className="text-primary h-5 w-5" aria-hidden="true" />
                <span
                  className="flex items-center gap-0.5"
                  aria-label={`Оценка ${review.rating} из 5`}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      className={
                        index < review.rating
                          ? 'fill-primary text-primary h-3.5 w-3.5'
                          : 'text-muted-foreground h-3.5 w-3.5'
                      }
                      aria-hidden="true"
                    />
                  ))}
                </span>
              </div>

              <blockquote className="text-foreground mt-4 flex-1 text-sm leading-relaxed">
                «{review.text}»
              </blockquote>

              <figcaption className="border-border mt-5 border-t pt-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-foreground text-sm font-semibold">
                    {review.author}
                  </p>
                  <span className="text-muted-foreground font-mono text-[10px] tracking-wide uppercase">
                    {review.date}
                  </span>
                </div>
                <p className="text-primary mt-1.5 flex items-center gap-1.5 font-mono text-[11px] font-medium">
                  <Car className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {review.car}
                </p>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                  {review.service}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
