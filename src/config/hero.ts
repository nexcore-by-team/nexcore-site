export const heroContent = {
  badge: '[ РАЗРАБОТКА ПОД КЛЮЧ • WEB & SEO ]',
  title: {
    prefix: 'NEXCORE — создаём ',
    accent1: 'сайты',
    middle: ', ',
    beforeAccent2: 'которые ',
    accent2: 'приносят заявки',
  },
  description:
    'Проектируем быстрые продающие лендинги и сайты для бизнеса. Продуманная структура, адаптив под телефоны, базовое SEO и подключение аналитики — без шаблонных решений.',
  buttons: {
    primary: 'Смотреть услуги и цены',
    telegram: 'Написать в Telegram',
  },
  trustItems: [
    { icon: 'palette', text: 'Индивидуальный дизайн' },
    { icon: 'shield', text: 'Фиксированная смета' },
    { icon: 'file', text: 'Договор и чек (НПД)' },
  ],
  form: {
    title: 'Обсудим ваш проект?',
    subtitle:
      'Оставьте контакт — свяжемся в Telegram или по телефону, изучим задачу и подготовим расчёт стоимости.',
    nameLabel: 'Ваше имя',
    namePlaceholder: 'Как к вам обращаться?',
    contactLabel: 'Телефон или Telegram',
    contactPlaceholder: '+375 29 123-45-67 или @username',
    serviceLabel: 'Выберите услугу',
    serviceOptions: [
      { value: 'landing', label: 'Лендинг под ключ' },
      { value: 'multipage', label: 'Многостраничный сайт' },
      { value: 'redesign', label: 'Интеграции / Доработка' },
      { value: 'other', label: 'Другая задача' },
    ],
    comment: {
      toggle: 'Добавить комментарий или ссылку на сайт',
      label: 'Комментарий к задаче',
      optionalLabel: '(необязательно)',
      placeholder: 'Опишите задачу или вставьте ссылку на текущий сайт',
      closeAriaLabel: 'Скрыть комментарий',
    },
    consent: {
      label: 'Я согласен с ',
      linkLabel: 'политикой обработки персональных данных',
      href: '/privacy',
    },
    submitText: 'Получить расчёт',
    submittingText: 'Отправляю...',
    footnote: 'Отвечаем лично в мессенджере • Без спама и навязчивых звонков',
    success: {
      title: 'Заявка отправлена',
      description:
        'Спасибо! Мы получили вашу заявку и свяжемся с вами в Telegram или по телефону в ближайшее время.',
      leadIdLabel: 'Номер заявки:',
      againLabel: 'Отправить ещё одну',
      telegramLabel: 'Написать в Telegram',
    },
  },
} as const;
