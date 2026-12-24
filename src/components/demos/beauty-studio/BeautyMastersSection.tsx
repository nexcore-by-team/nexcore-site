import Image from 'next/image';
import { Star } from 'lucide-react';

import { BEAUTY_MASTERS } from '@/config/demos/beauty-studio';
import { getBeautyCategoryLabel } from '@/lib/demos/beauty-pricing';

export function BeautyMastersSection() {
  return (
    <section id="masters" className="bg-background scroll-mt-28 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
            Команда
          </p>
          <h2 className="text-foreground mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
            Мастера, которым доверяют
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            Небольшая команда с профильным образованием и многолетней практикой.
            Каждый мастер ведёт ограниченное число гостей в день — без спешки и
            конвейера.
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BEAUTY_MASTERS.map((master) => (
            <article key={master.id} className="group">
              <div className="border-border bg-muted relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl border">
                <Image
                  src={master.image}
                  alt={`${master.name} — ${master.role} в студии красоты LUMIÈRE`}
                  width={800}
                  height={1000}
                  unoptimized
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-foreground font-serif text-xl font-medium">
                      {master.name}
                    </h3>
                    <p className="text-accent mt-1 text-sm font-medium">
                      {master.role}
                    </p>
                  </div>
                  <span className="text-foreground inline-flex shrink-0 items-center gap-1 text-sm font-semibold">
                    <Star className="fill-accent text-accent h-3.5 w-3.5" aria-hidden="true" />
                    {master.rating.toFixed(1)}
                  </span>
                </div>
                <p className="text-muted-foreground mt-2 text-sm">
                  {master.experience}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {master.specialtyCategories.map((category) => (
                    <li
                      key={category}
                      className="border-border bg-muted text-muted-foreground rounded-full border px-3 py-1 text-xs"
                    >
                      {getBeautyCategoryLabel(category)}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
