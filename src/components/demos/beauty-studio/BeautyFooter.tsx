import { Clock, MapPin, Phone, Sparkles } from 'lucide-react';

import { BEAUTY_SITE } from '@/config/demos/beauty-studio';

export function BeautyFooter() {
  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden">
      <div className="bg-accent/25 pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 opacity-80" aria-hidden="true" />
            <span className="font-serif text-2xl font-semibold tracking-[0.18em]">
              {BEAUTY_SITE.brand}
            </span>
          </div>
          <p className="text-primary-foreground/75 mt-4 max-w-md text-sm leading-relaxed">
            {BEAUTY_SITE.description}
          </p>
          <p className="text-primary-foreground/50 mt-4 max-w-md text-xs leading-relaxed">
            Демо-лендинг для портфолио NEXCORE: онлайн-запись имитируется, оплата
            не списывается.
          </p>
        </div>

        <div className="md:justify-self-end">
          <p className="text-primary-foreground/60 text-xs font-semibold tracking-[0.18em] uppercase">
            Контакты
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
              <span>{BEAUTY_SITE.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
              <span>{BEAUTY_SITE.hours}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 opacity-70"
                aria-hidden="true"
              />
              <span>
                {BEAUTY_SITE.phone}{' '}
                <span className="text-primary-foreground/50 text-xs">
                  (демо-контакт)
                </span>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
              <a
                href={BEAUTY_SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-foreground/80 underline-offset-4 transition-colors hover:underline"
              >
                {BEAUTY_SITE.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-primary-foreground/10 text-primary-foreground/50 relative mx-auto max-w-6xl border-t px-4 py-5 text-xs sm:px-6">
        © {new Date().getFullYear()} {BEAUTY_SITE.brand} · Минск · Демо-проект
        NEXCORE
      </div>
    </footer>
  );
}
