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
    'Пять понятных этапов. На каждом вы видите результат и понимаете, что будет дальше.',
  resultLabel: 'Результат',
  steps: [
    {
      id: 'brief',
      title: 'Анализ',
      description:
        'Изучаем вашу задачу, аудиторию и конкурентов. Продумываем структуру.',
      result: 'Бриф и план сайта',
    },
    {
      id: 'estimate',
      title: 'Смета',
      description:
        'Согласуем объём работ, бюджет и сроки. Фиксируем условия в договоре.',
      result: 'Смета и договор',
    },
    {
      id: 'design',
      title: 'Дизайн',
      description:
        'Проектируем ключевые экраны под ваш бренд и согласуем дизайн для разных устройств.',
      result: 'Утверждённый дизайн',
    },
    {
      id: 'development',
      title: 'Разработка',
      description:
        'Разрабатываем сайт, подключаем интеграции и тестируем его работу.',
      result: 'Тестовая версия',
    },
    {
      id: 'launch',
      title: 'Запуск',
      description:
        'Настраиваем домен и хостинг, запускаем сайт и передаём доступы.',
      result: 'Работающий сайт',
    },
  ],
} as const satisfies ProcessContent;
