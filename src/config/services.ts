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
  readonly scopeNote: string;
  readonly tariffs: readonly ServiceTariff[];
}

export const servicesContent = {
  badge: "01 / УСЛУГИ И ЦЕНЫ",
  title: {
    prefix: "Услуги и ",
    accent: "цены",
  },
  description:
    "Стартовые цены и сроки. Точную смету и состав работ согласуем до разработки.",
  pricePrefix: "от",
  audienceLabel: "Для кого",
  includesLabel: "Что входит",
  featuredBadge: "Для продвижения в поиске",
  scopeNote: "Объём правок фиксируется в смете. Домен, хостинг и платные сервисы оплачиваются отдельно.",
  tariffs: [
    {
      id: "landing",
      formService: "landing",
      title: "Лендинг под ключ",
      priceFrom: 800,
      currency: "BYN",
      duration: "7–14 дней",
      audience:
        "Для рекламы, презентации услуги и приёма заявок.",
      includes: [
        "Анализ ниши и конкурентов",
        "Структура и тексты с фокусом на клиента",
        "Уникальный дизайн и адаптив",
        "Подключение согласованного канала заявок",
        "Базовое SEO и настройка аналитики",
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
        "Для нескольких услуг и развития поискового трафика.",
      includes: [
        "Проектирование структуры страниц",
        "Каталоги услуг, кейсов и отзывов",
        "Блог для публикации материалов",
        "Оптимизация скорости и Core Web Vitals",
        "Техническое SEO и микроразметка",
      ],
      cta: "Обсудить сайт",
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
        "Для действующих сайтов, которым нужны правки или ускорение.",
      includes: [
        "Подключение согласованного канала заявок",
        "Редизайн и вёрстка новых блоков",
        "Адаптив под мобильные экраны",
        "Оптимизация скорости загрузки",
        "Доработка и валидация форм",
      ],
      cta: "Оценить задачу",
    },
  ],
} as const satisfies ServicesContent;
