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
        'Расскажите о бизнесе, клиентах и целях. Поделитесь материалами, если они есть.',
      result: 'Бриф и план сайта',
    },
    {
      id: 'estimate',
      title: 'Смета',
      description:
        'Получаете предложение со стоимостью, сроками и составом работ. Условия согласуем до старта.',
      result: 'Смета и договор',
    },
    {
      id: 'design',
      title: 'Дизайн',
      description:
        'Вы оцениваете ключевые экраны, оставляете замечания и согласуете дизайн.',
      result: 'Утверждённый дизайн',
    },
    {
      id: 'development',
      title: 'Разработка',
      description:
        'Получаете ссылку на тестовую версию для проверки и согласования перед публикацией.',
      result: 'Тестовая версия',
    },
    {
      id: 'launch',
      title: 'Запуск',
      description:
        'Получаете сайт на своём домене, доступы и пояснения по дальнейшей работе.',
      result: 'Работающий сайт',
    },
  ],
} as const satisfies ProcessContent;
