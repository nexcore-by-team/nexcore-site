export type BenefitIcon = 'code' | 'seo' | 'shield' | 'users';

export interface BenefitItem {
  readonly id: string;
  readonly icon: BenefitIcon;
  readonly title: string;
  readonly description: string;
}

export interface BenefitsContent {
  readonly badge: string;
  readonly title: {
    readonly prefix: string;
    readonly accent: string;
  };
  readonly description: string;
  readonly items: readonly BenefitItem[];
}

export const benefitsContent = {
  badge: '[ ПОЧЕМУ МЫ ]',
  title: {
    prefix: 'Почему выбирают ',
    accent: 'NEXCORE',
  },
  description:
    'Четыре принципа, на которых строится каждый проект — без громких слов.',
  items: [
    {
      id: 'code',
      icon: 'code',
      title: 'Быстрая загрузка без конструкторов',
      description:
        'Пишем лёгкий код вместо громоздких шаблонов — сайт открывается за секунду и не теряет трафик с рекламы.',
    },
    {
      id: 'seo',
      icon: 'seo',
      title: 'Готовность к SEO и рекламе с первого дня',
      description:
        'Сразу настраиваем правильную структуру заголовков, мета-теги, карту сайта для поиска и цели в Яндекс.Метрике.',
    },
    {
      id: 'fixed-estimate',
      icon: 'shield',
      title: 'Фиксированная смета и работа по НПД',
      description:
        'Цена и сроки закрепляются до старта. Никаких скрытых доплат в процессе, официальный договор и чек из «Профдохода».',
    },
    {
      id: 'direct',
      icon: 'users',
      title: 'Прямой диалог с авторами проекта',
      description:
        'Вы общаетесь напрямую с разработчиками в Telegram — без менеджеров-посредников, задержек и «испорченного телефона».',
    },
  ],
} as const satisfies BenefitsContent;
