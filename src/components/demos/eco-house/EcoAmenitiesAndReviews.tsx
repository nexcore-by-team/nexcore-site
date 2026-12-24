import {
  Flame,
  Quote,
  Star,
  Telescope,
  TreePine,
  Waves,
  type LucideIcon,
} from 'lucide-react';

import {
  ECO_EXPERIENCES,
  ECO_REVIEWS,
  type EcoExperienceIcon,
} from '@/config/demos/eco-house';

const experienceIcons: Record<EcoExperienceIcon, LucideIcon> = {
  TreePine,
  Waves,
  Telescope,
  Flame,
};

export function EcoAmenitiesAndReviews() {
  return (
    <>
      <section
        id="experiences"
        className="bg-background scroll-mt-28 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
              Впечатления
            </p>
            <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Чем заняться в «Хвое &amp; Тиши»
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed">
              Никаких аниматоров и расписаний: только лес, вода и занятия,
              которые возвращают к себе.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ECO_EXPERIENCES.map((experience) => {
              const Icon = experienceIcons[experience.icon];
              return (
                <article
                  key={experience.id}
                  className="border-border bg-muted hover:border-primary/40 flex flex-col rounded-3xl border p-5 transition-colors"
                >
                  <span className="bg-primary text-primary-foreground flex h-11 w-11 items-center justify-center rounded-2xl">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-accent mt-4 text-[11px] font-semibold tracking-wide uppercase">
                    {experience.season}
                  </p>
                  <h3 className="text-foreground mt-1.5 text-lg font-bold">
                    {experience.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {experience.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-muted scroll-mt-28 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
              Отзывы гостей
            </p>
            <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Что говорят те, кто уже выдохнул
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ECO_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="border-border bg-background flex flex-col rounded-3xl border p-6 shadow-sm"
              >
                <Quote className="text-accent h-6 w-6" aria-hidden="true" />
                <blockquote className="text-foreground mt-4 flex-1 text-sm leading-relaxed">
                  «{review.text}»
                </blockquote>
                <figcaption className="border-border mt-5 border-t pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-foreground text-sm font-semibold">
                      {review.author}
                    </span>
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
                  <p className="text-muted-foreground mt-1 text-xs">
                    {review.cabin} · {review.date}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
