export const heroContent = {
  badge: 'АВТОРСКАЯ ВЕБ-СТУДИЯ • МИНСК',
  title: {
    prefix: 'Сайты, которые',
    accent: 'приносят заявки',
  },
  description:
    'Разработка сайтов в Минске и Беларуси: индивидуальный дизайн, понятный путь клиента к заявке, техническое SEO и аналитика.',
  buttons: {
    primary: 'Смотреть услуги и цены',
    telegram: 'Написать в Telegram',
  },
  trustItems: [
    { icon: 'message', text: 'Прямой контакт с разработчиком' },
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
    submittingText: 'Отправка…',
    footnote: 'Без спама и навязчивых звонков',
    success: {
      title: 'Заявка отправлена',
      description:
        'Спасибо! Заявка отправлена. Свяжусь с вами по указанному контакту. Если захотите дополнить задачу, напишите в Telegram.',
      leadIdLabel: 'Номер заявки:',
      againLabel: 'Отправить ещё одну',
      telegramLabel: 'Написать в Telegram',
    },
  },
} as const;
