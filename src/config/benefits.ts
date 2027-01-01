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
    'Удобный для клиентов сайт, который отражает ваш бренд и готов к продвижению.',
  items: [
    {
      id: 'strategy',
      icon: 'target',
      title: 'Понятный путь к заявке',
      description:
        'Клиент быстро понимает предложение и находит способ связаться.',
    },
    {
      id: 'design',
      icon: 'palette',
      title: 'Дизайн с характером',
      description: 'Выразительный дизайн под ваш бренд, а не готовый шаблон.',
    },
    {
      id: 'code',
      icon: 'code',
      title: 'Скорость и удобство',
      description: 'Быстрая загрузка и удобное использование на любых экранах.',
    },
    {
      id: 'seo',
      icon: 'seo',
      title: 'Основа для продвижения',
      description:
        'Техническое SEO и аналитика для оценки обращений и улучшения сайта.',
    },
  ],
} as const satisfies BenefitsContent;
