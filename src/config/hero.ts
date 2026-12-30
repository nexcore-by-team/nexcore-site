export const heroContent = {
  badge: 'ВЕБ-СТУДИЯ • ДИЗАЙН И РАЗРАБОТКА',
  title: {
    prefix: '',
    accent1: 'Сайты',
    middle: ', ',
    beforeAccent2: 'которые ',
    accent2: 'приносят заявки',
  },
  description:
    'Разработка под задачи бизнеса: индивидуальный дизайн, продуманная структура, SEO и аналитика. От идеи до запуска.',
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
    title: 'Расскажите о задаче',
    subtitle: 'Оставьте имя и контакт, выберите интересующую услугу.',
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
      label:
        'Даю согласие на обработку персональных данных для рассмотрения заявки и подготовки расчёта на условиях, описанных в ',
      linkLabel: 'политике в отношении обработки персональных данных',
      href: '/privacy',
    },
    submitText: 'Получить расчёт',
    submittingText: 'Отправляю...',
    footnote: 'Без спама и навязчивых звонков',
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
