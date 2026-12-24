import { MapPin, Phone, Plus, TreePine } from 'lucide-react';

import { ECO_FAQ, ECO_SITE } from '@/config/demos/eco-house';

export function EcoFaqAndFooter() {
  return (
    <>
      <section id="faq" className="bg-background scroll-mt-28 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
              Вопросы и ответы
            </p>
            <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Всё, что важно знать перед заездом
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {ECO_FAQ.map((item) => (
              <details
                key={item.id}
                className="group border-border bg-muted open:bg-background rounded-2xl border px-5 sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-foreground text-base font-semibold sm:text-lg">
                    {item.question}
                  </h3>
                  <Plus
                    className="text-primary h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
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

      <footer className="bg-primary text-primary-foreground relative overflow-hidden">
        <div className="bg-accent/20 pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="bg-primary-foreground/10 flex h-10 w-10 items-center justify-center rounded-full">
                <TreePine className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xl font-bold tracking-tight">
                {ECO_SITE.brand}
              </span>
            </div>
            <p className="text-primary-foreground/75 mt-4 max-w-md text-sm leading-relaxed">
              {ECO_SITE.tagline}. {ECO_SITE.footer.hours}.
            </p>
            <p className="text-primary-foreground/60 mt-4 max-w-md text-xs leading-relaxed">
              {ECO_SITE.footer.disclaimer}
            </p>
          </div>

          <div className="md:justify-self-end">
            <p className="text-primary-foreground/60 text-xs font-semibold tracking-[0.18em] uppercase">
              Контакты
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 opacity-70"
                  aria-hidden="true"
                />
                <span>{ECO_SITE.footer.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 opacity-70"
                  aria-hidden="true"
                />
                <a
                  href={ECO_SITE.phoneHref}
                  className="hover:text-primary-foreground/80 underline-offset-4 transition-colors hover:underline"
                >
                  {ECO_SITE.phone}
                </a>
              </li>
            </ul>
            <p className="text-primary-foreground/60 mt-4 text-xs">
              {ECO_SITE.location}
            </p>
          </div>
        </div>
        <div className="border-primary-foreground/10 text-primary-foreground/50 relative mx-auto max-w-6xl border-t px-4 py-5 text-xs sm:px-6">
          © {new Date().getFullYear()} {ECO_SITE.brand} · Демо-проект NEXCORE
        </div>
      </footer>
    </>
  );
}
