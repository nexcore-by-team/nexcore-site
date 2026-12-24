export interface DemoShowcaseItem {
  readonly id: string;
  readonly title: string;
  readonly niche: string;
  readonly href: string;
  readonly badge: string;
  readonly description: string;
  readonly features: readonly [string, string, string];
  readonly previewImage: string;
  readonly previewAlt: string;
  readonly previewWidth: number;
  readonly previewHeight: number;
}

export const DEMO_SHOWCASE_ITEMS = [
  {
    id: 'eco-house',
    title: 'Хвоя & Тишь',
    niche: 'Экотуризм и аренда коттеджей',
    href: '/demo/eco-house',
    badge: 'ДЕМО-КОНЦЕПТ',
    description:
      'Атмосферный лендинг загородного комплекса с живым расчётом стоимости проживания и онлайн-бронированием.',
    features: [
      'Калькулятор дат, гостей и доп. услуг в BYN',
      'Интерактивный выбор домика и банного чана',
      'Мгновенная генерация кода бронирования',
    ],
    previewImage: '/demos/eco-house/hero-cabin.svg',
    previewAlt:
      'A-frame домик у озера Нарочь на закате — превью демо «Хвоя & Тишь»',
    previewWidth: 1200,
    previewHeight: 900,
  },
  {
    id: 'beauty-studio',
    title: 'LUMIÈRE',
    niche: 'Студия красоты и эстетики',
    href: '/demo/beauty-studio',
    badge: 'ДЕМО-КОНЦЕПТ',
    description:
      'Эстетичный сайт бьюти-студии с интерактивным прайс-листом и пошаговой онлайн-записью к мастерам.',
    features: [
      'Фильтрация прайс-листа по направлениям',
      '3-шаговая запись: услуга → мастер → слот',
      'Расчёт скидки первого визита и талон',
    ],
    previewImage: '/demos/beauty-studio/hero-studio.svg',
    previewAlt:
      'Интерьер студии красоты LUMIÈRE с арочным зеркалом и сухоцветами — превью демо LUMIÈRE',
    previewWidth: 1000,
    previewHeight: 1250,
  },
  {
    id: 'auto-service',
    title: 'APEX GARAGE',
    niche: 'СТО и шиномонтаж',
    href: '/demo/auto-service',
    badge: 'ДЕМО-КОНЦЕПТ',
    description:
      'Индустриальный лендинг автотехцентра с калькулятором сезонного шиномонтажа и записью на пост.',
    features: [
      'Расчёт цены по классу авто и радиусу R13–R22',
      'Выбор филиала СТО и свободного времени',
      'Расчёт времени в боксе и заказ-наряд',
    ],
    previewImage: '/demos/auto-service/hero-garage.svg',
    previewAlt:
      'Автомобиль на подъёмнике и схема колеса APEX GARAGE — превью демо автосервиса',
    previewWidth: 1200,
    previewHeight: 900,
  },
] as const satisfies readonly DemoShowcaseItem[];
