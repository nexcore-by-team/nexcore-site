export type BenefitIcon =
  'target' | 'palette' | 'code' | 'seo' | 'shield' | 'users';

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
  badge: '02 / НАШ ПОДХОД',
  title: {
    prefix: 'Сначала задача.',
    accent: 'Потом решение.',
  },
  description:
    'Красивого сайта недостаточно. Мы соединяем понимание бизнеса, визуальный дизайн и инженерную дисциплину, чтобы сайт решал конкретную задачу.',
  items: [
    {
      id: 'strategy',
      icon: 'target',
      title: 'Начинаем с бизнеса',
      description:
        'Изучаем нишу, конкурентов и аудиторию. Продумываем путь посетителя от первого экрана до заявки.',
    },
    {
      id: 'design',
      icon: 'palette',
      title: 'Индивидуальный дизайн',
      description:
        'Подбираем визуальный язык, структуру и подачу под ваш продукт, а не под готовый шаблон.',
    },
    {
      id: 'code',
      icon: 'code',
      title: 'Скорость и качество',
      description:
        'Next.js, семантическая вёрстка, адаптивность, оптимизация ресурсов и проверка на разных экранах.',
    },
    {
      id: 'seo',
      icon: 'seo',
      title: 'SEO и аналитика',
      description:
        'Закладываем метаданные, микроразметку и карту сайта. Подключаем аналитику, чтобы отслеживать обращения.',
    },
    {
      id: 'fixed-estimate',
      icon: 'shield',
      title: 'Прозрачная смета',
      description:
        'До начала работы согласовываем объём, стоимость и сроки. Дополнительные задачи оцениваем отдельно.',
    },
    {
      id: 'direct',
      icon: 'users',
      title: 'Прямой диалог',
      description:
        'Общаетесь с теми, кто делает сайт. Показываем промежуточные версии и обсуждаем решения вместе.',
    },
  ],
} as const satisfies BenefitsContent;
