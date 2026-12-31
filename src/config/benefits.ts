export type BenefitIcon = 'target' | 'palette' | 'code' | 'seo';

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
  badge: '02 / ПРЕИМУЩЕСТВА',
  title: {
    prefix: 'Что получает',
    accent: 'ваш бизнес.',
  },
  description:
    'Сайт как рабочий инструмент бизнеса: удобный для клиентов, выразительный и подготовленный к дальнейшему продвижению.',
  items: [
    {
      id: 'strategy',
      icon: 'target',
      title: 'Понятный путь к заявке',
      description:
        'Посетителю легко разобраться в предложении, найти важную информацию и связаться с вами.',
    },
    {
      id: 'design',
      icon: 'palette',
      title: 'Дизайн с характером',
      description:
        'Типографика, цвет и композиция отражают особенности вашего бренда, а не повторяют готовый шаблон.',
    },
    {
      id: 'code',
      icon: 'code',
      title: 'Скорость и удобство',
      description:
        'Адаптивная и доступная вёрстка, оптимизированная загрузка и удобная работа на телефонах и компьютерах.',
    },
    {
      id: 'seo',
      icon: 'seo',
      title: 'Основа для продвижения',
      description:
        'Техническое SEO для индексации и согласованная аналитика, чтобы оценивать обращения и улучшать сайт.',
    },
  ],
} as const satisfies BenefitsContent;
