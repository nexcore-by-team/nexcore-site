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
  readonly cta: string;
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
  readonly featuredBadge: string;
  readonly tariffs: readonly ServiceTariff[];
}

export const servicesContent = {
  badge: "01 / УСЛУГИ И ЦЕНЫ",
  title: {
    prefix: "Услуги и ",
    accent: "цены",
  },
  description:
    "Показываем стартовые цены. После обсуждения задачи согласовываем смету, сроки и состав работ до начала разработки.",
  pricePrefix: "от",
  audienceLabel: "Для кого",
  includesLabel: "Что входит",
  featuredBadge: "Для роста в поиске",
  tariffs: [
    {
      id: "landing",
      formService: "landing",
      title: "Лендинг под ключ",
      priceFrom: 800,
      currency: "BYN",
      duration: "7–14 дней",
      audience:
        "Малый бизнес, мастера и эксперты для быстрого запуска рекламы и заявок.",
      includes: [
        "Анализ ниши и конкурентов",
        "Продающая структура и тексты",
        "Уникальный дизайн и адаптив",
        "Отправка заявок в Telegram",
        "Базовое SEO, Метрика и GA4",
      ],
      cta: "Заказать лендинг",
    },
    {
      id: "multipage",
      formService: "multipage",
      title: "Многостраничный сайт с SEO",
      priceFrom: 1800,
      currency: "BYN",
      duration: "от 14 дней",
      audience:
        "Компании, сервисы и специалисты, которым важно развивать поисковый трафик.",
      includes: [
        "Проектирование структуры страниц",
        "Каталоги услуг, кейсов и отзывов",
        "Раздел блога для SEO-трафика",
        "Оптимизация скорости и Core Web Vitals",
        "Техническое SEO и микроразметка",
      ],
      cta: "Обсудить проект",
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
        "Владельцы действующих сайтов, которым нужно ускорение или правки.",
      includes: [
        "Отправка заявок в Telegram",
        "Редизайн и вёрстка новых блоков",
        "Адаптив под мобильные экраны",
        "Оптимизация скорости загрузки",
        "Доработка и валидация форм",
      ],
      cta: "Оценить задачу",
    },
  ],
} as const satisfies ServicesContent;
