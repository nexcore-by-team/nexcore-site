import type { LeadFormValues } from "@/schemas/lead.schema";

export const serviceIds = ["landing", "multipage", "integrations"] as const;

export type ServiceId = (typeof serviceIds)[number];

export interface ServiceTariff {
  readonly id: ServiceId;
  readonly formService: LeadFormValues["service"];
  readonly title: string;
  readonly priceFrom: number;
  readonly currency: "BYN";
  readonly duration: string;
  readonly audience: string;
  readonly includes: readonly string[];
  readonly featured?: boolean;
}

export interface ServicesContent {
  readonly badge: string;
  readonly title: {
    readonly prefix: string;
    readonly accent: string;
  };
  readonly description: string;
  readonly pricePrefix: string;
  readonly audienceLabel: string;
  readonly includesLabel: string;
  readonly cta: string;
  readonly featuredBadge: string;
  readonly tariffs: readonly ServiceTariff[];
}

export const servicesContent = {
  badge: "[ УСЛУГИ И ЦЕНЫ ]",
  title: {
    prefix: "Услуги и ",
    accent: "прозрачные цены",
  },
  description:
    "Фиксируем стартовую стоимость и сроки до старта. После брифа называем точную смету — без скрытых доплат в процессе работы.",
  pricePrefix: "от",
  audienceLabel: "Для кого",
  includesLabel: "Что входит",
  cta: "Обсудить задачу",
  featuredBadge: "Популярный выбор",
  tariffs: [
    {
      id: "landing",
      formService: "landing",
      title: "Лендинг под ключ",
      priceFrom: 800,
      currency: "BYN",
      duration: "7–14 дней",
      audience:
        "Запуск рекламы, презентация конкретной услуги, сбор заявок.",
      includes: [
        "Анализ ниши и конкурентов",
        "Продающая структура блоков",
        "Уникальный дизайн и адаптив",
        "Форма заявок в Telegram",
        "Базовое SEO и подключение Яндекс.Метрики / GA4",
      ],
    },
    {
      id: "multipage",
      formService: "multipage",
      title: "Многостраничный сайт с SEO",
      priceFrom: 1800,
      currency: "BYN",
      duration: "от 14 дней",
      audience:
        "Компании, сервисы и эксперты, которым нужен полноценный сайт услуг, портфолио и блог.",
      includes: [
        "Проектирование структуры страниц",
        "Каталоги услуг и кейсов",
        "Удобный раздел блога и новостей",
        "Высокая скорость загрузки (PageSpeed 90+)",
        "Техническое SEO и микроразметка",
      ],
      featured: true,
    },
    {
      id: "integrations",
      formService: "redesign",
      title: "Интеграции и доработки",
      priceFrom: 150,
      currency: "BYN",
      duration: "1–5 дней",
      audience:
        "Действующие сайты, которым нужно ускорение, новые блоки или доработка форм обратной связи.",
      includes: [
        "Отправка заявок с сайта в Telegram",
        "Редизайн и вёрстка новых блоков и страниц",
        "Адаптив под мобильные устройства",
        "Оптимизация и ускорение загрузки сайта (PageSpeed)",
        "Доработка и валидация форм обратной связи",
      ],
    },
  ],
} as const satisfies ServicesContent;
