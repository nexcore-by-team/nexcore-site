import Image from 'next/image';
import { ArrowUpRight, Check, Maximize2, Users } from 'lucide-react';

import { ECO_CABINS } from '@/config/demos/eco-house';
import { cn } from '@/lib/utils';

interface EcoCabinsSectionProps {
  selectedCabinId: string;
  onSelectCabin: (cabinId: string) => void;
}

export function EcoCabinsSection({
  selectedCabinId,
  onSelectCabin,
}: EcoCabinsSectionProps) {
  return (
    <section id="cabins" className="bg-background scroll-mt-28 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
            Домики
          </p>
          <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Три способа пожить в лесу
          </h2>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            Каждый домик стоит на отдельном участке среди сосен: соседей не
            видно и не слышно, а до воды — не больше семи минут пешком.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ECO_CABINS.map((cabin) => {
            const selected = cabin.id === selectedCabinId;

            return (
              <article
                key={cabin.id}
                className={cn(
                  'border-border bg-background flex flex-col overflow-hidden rounded-3xl border shadow-sm transition-shadow hover:shadow-xl',
                  selected && 'border-accent ring-accent/20 ring-2',
                )}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={cabin.image}
                    alt={`${cabin.name} — ${cabin.tag} в эко-отеле Хвоя и Тишь`}
                    width={800}
                    height={600}
                    unoptimized
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="bg-background/90 text-primary absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur">
                    {cabin.tag}
                  </span>
                  {selected && (
                    <span className="bg-accent text-accent-foreground absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold">
                      Выбран
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-foreground text-xl font-bold">
                    {cabin.name}
                  </h3>
                  <div className="text-muted-foreground mt-2 flex items-center gap-4 text-xs font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {cabin.area}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {cabin.capacity}
                    </span>
                  </div>

                  <ul className="mt-4 flex-1 space-y-2">
                    {cabin.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-muted-foreground flex items-start gap-2 text-sm"
                      >
                        <Check
                          className="text-primary mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="border-border mt-6 flex items-end justify-between gap-3 border-t pt-5">
                    <p>
                      <span className="text-muted-foreground block text-xs">
                        Ночь от
                      </span>
                      <span className="text-foreground text-2xl font-bold">
                        {cabin.pricePerNight}{' '}
                        <span className="text-sm font-semibold">BYN</span>
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectCabin(cabin.id)}
                      aria-pressed={selected}
                      className={cn(
                        'inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none',
                        selected
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-accent text-accent-foreground hover:bg-accent/90',
                      )}
                    >
                      Забронировать
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
