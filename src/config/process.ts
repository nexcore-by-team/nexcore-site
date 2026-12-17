export type ProcessStepIcon =
  | 'brief'
  | 'estimate'
  | 'design'
  | 'development'
  | 'launch';

export interface ProcessStep {
  readonly id: string;
  readonly icon: ProcessStepIcon;
  readonly title: string;
  readonly description: string;
}

export interface ProcessContent {
  readonly badge: string;
  readonly title: {
    readonly prefix: string;
    readonly accent: string;
  };
  readonly description: string;
  readonly steps: readonly ProcessStep[];
}

export const processContent = {
  badge: '[ КАК МЫ РАБОТАЕМ ]',
  title: {
    prefix: 'Прозрачные ',
    accent: 'этапы работы',
  },
  description:
    'Ведём проект от брифа до запуска без сюрпризов по срокам и бюджету — вы видите результат на каждом этапе.',
  steps: [
    {
      id: 'brief',
      icon: 'brief',
      title: 'Бриф и анализ',
      description:
        'Изучаем нишу, конкурентов и цель сайта, формируем структуру страниц и согласуем её с вами до старта работ.',
    },
    {
      id: 'estimate',
      icon: 'estimate',
      title: 'Фиксированная смета и договор',
      description:
        'Согласовываем объём работ, сроки и точную стоимость и закрепляем все условия в договоре — без скрытых доплат.',
    },
    {
      id: 'design',
      icon: 'design',
      title: 'Дизайн и прототип',
      description:
        'Собираем современный интерфейс под ваш бренд с акцентом на удобство с телефона и понятную структуру.',
    },
    {
      id: 'development',
      icon: 'development',
      title: 'Разработка и интеграции',
      description:
        'Пишем чистый код на Next.js, подключаем формы в Telegram, аналитику и техническое SEO.',
    },
    {
      id: 'launch',
      icon: 'launch',
      title: 'Запуск в РБ и чек НПД',
      description:
        'Помогаем с доменом .by и хостингом в РБ, передаём все права на код и выдаём официальный чек НПД.',
    },
  ],
} as const satisfies ProcessContent;
