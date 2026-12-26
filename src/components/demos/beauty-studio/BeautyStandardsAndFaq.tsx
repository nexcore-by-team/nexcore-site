import {
  FlaskConical,
  MessageCircle,
  Plus,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

import {
  BEAUTY_FAQ,
  BEAUTY_STANDARDS,
  type BeautyStandardIcon,
} from '@/config/demos/beauty-studio';
import { buildBeautyJsonLd } from '@/lib/demos/beauty-jsonld';
import { BeautyFooter } from './BeautyFooter';

const standardIcons: Record<BeautyStandardIcon, LucideIcon> = {
  ShieldCheck,
  FlaskConical,
  MessageCircle,
};

export function BeautyStandardsAndFaq() {
  const jsonLd = JSON.stringify(buildBeautyJsonLd()).replace(/</g, '\\u003c');

  return (
    <>
      <section id="standards" className="bg-muted scroll-mt-28 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-accent text-xs font-semibold tracking-[0.18em] uppercase">
              Как мы работаем
            </p>
            <h2 className="text-foreground mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Стандарты сервиса LUMIÈRE
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed">
              Три правила, по которым строится каждый визит — от обработки
              инструментов до финального ухода.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BEAUTY_STANDARDS.map((standard) => {
              const Icon = standardIcons[standard.icon];

              return (
                <article
                  key={standard.id}
                  className="border-border bg-background flex flex-col rounded-3xl border p-6 shadow-sm"
                >
                  <span className="bg-primary text-primary-foreground flex h-11 w-11 items-center justify-center rounded-2xl">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-foreground mt-5 font-serif text-xl leading-snug font-medium">
                    {standard.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                    {standard.description}
                  </p>
                </article>
              );
            })}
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
