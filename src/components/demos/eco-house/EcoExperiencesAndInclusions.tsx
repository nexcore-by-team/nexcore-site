import {
  BedDouble,
  Coffee,
  Flame,
  Telescope,
  TreePine,
  Waves,
  Wifi,
  type LucideIcon,
} from 'lucide-react';

import {
  ECO_EXPERIENCES,
  ECO_INCLUSIONS,
  type EcoExperienceIcon,
  type EcoInclusionIcon,
} from '@/config/demos/eco-house';

const experienceIcons: Record<EcoExperienceIcon, LucideIcon> = {
  TreePine,
  Waves,
  Telescope,
  Flame,
};

const inclusionIcons: Record<EcoInclusionIcon, LucideIcon> = {
  BedDouble,
  Coffee,
  Flame,
  Wifi,
};

export function EcoExperiencesAndInclusions() {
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

      <section id="included" className="bg-muted scroll-mt-28 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
                Включено в проживание
              </p>
              <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Что включено в каждый заезд
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
              Базовые удобства уже входят в стоимость домика — без скрытых
              доплат и мелкого шрифта.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {ECO_INCLUSIONS.map((item) => {
              const Icon = inclusionIcons[item.icon];
              return (
                <article
                  key={item.id}
                  className="border-border bg-background flex items-start gap-4 rounded-3xl border p-5 shadow-sm sm:p-6"
                >
                  <span className="bg-primary text-primary-foreground flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-foreground text-lg leading-snug font-bold">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
