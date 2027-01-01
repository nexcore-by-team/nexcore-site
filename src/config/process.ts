export interface ProcessStep {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly result: string;
}

export interface ProcessContent {
  readonly badge: string;
  readonly title: {
    readonly prefix: string;
    readonly accent: string;
  };
  readonly description: string;
  readonly resultLabel: string;
  readonly steps: readonly ProcessStep[];
}

export const processContent = {
  badge: '03 / ЭТАПЫ РАБОТЫ',
  title: {
    prefix: 'От идеи ',
    accent: 'до запуска.',
  },
  description:
    'На каждом из пяти этапов понятно, что требуется от вас и какой результат вы получаете.',
  resultLabel: 'Результат',
  steps: [
    {
      id: 'brief',
      title: 'Анализ',
      description:
        'Обсуждаем бизнес, клиентов и цели. Определяем структуру сайта.',
      result: 'Бриф и план сайта',
    },
    {
      id: 'estimate',
      title: 'Смета',
      description: 'Согласуем стоимость, сроки и объём работ до старта.',
      result: 'Смета и договор',
    },
    {
      id: 'design',
      title: 'Дизайн',
      description: 'Показываю ключевые экраны. Вы согласуете дизайн.',
      result: 'Утверждённый дизайн',
    },
    {
      id: 'development',
      title: 'Разработка',
      description: 'Вы проверяете тестовую версию перед публикацией.',
      result: 'Тестовая версия',
    },
    {
      id: 'launch',
      title: 'Запуск',
      description: 'Запускаю сайт на вашем домене и передаю доступы.',
      result: 'Работающий сайт',
    },
  ],
} as const satisfies ProcessContent;
