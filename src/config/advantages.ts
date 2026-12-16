export type AdvantageIcon = 'code' | 'seo' | 'shield' | 'users';

export interface AdvantageItem {
  readonly id: string;
  readonly icon: AdvantageIcon;
  readonly title: string;
  readonly description: string;
}

export interface AdvantagesContent {
  readonly badge: string;
  readonly title: {
    readonly prefix: string;
    readonly accent: string;
  };
  readonly description: string;
  readonly items: readonly AdvantageItem[];
}

export const advantagesContent = {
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
      title: 'Чистый код без шаблонов',
      description:
        'Не делаем «сайты за 100 BYN на кривых шаблонах». Пишем лёгкий код, который быстро открывается и не теряет рекламный трафик.',
    },
    {
      id: 'seo',
      icon: 'seo',
      title: 'Фундамент для продвижения',
      description:
        'Сразу закладываем правильную структуру заголовков, мета-теги, sitemap и подключаем счётчики аналитики.',
    },
    {
      id: 'fixed-estimate',
      icon: 'shield',
      title: 'Фиксированная смета',
      description:
        'Никаких «доплат за правку запятой». Всё, что согласовано в ТЗ, выполняется строго в рамках сметы.',
    },
    {
      id: 'direct',
      icon: 'users',
      title: 'Прямой контакт с разработчиками',
      description:
        'Вы общаетесь напрямую с авторами проекта — без менеджеров-посредников и испорченного телефона.',
    },
  ],
} as const satisfies AdvantagesContent;
