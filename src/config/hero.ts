export const heroContent = {
  badge: "[ РАЗРАБОТКА ПОД КЛЮЧ • МИНСК И СНГ ]",
  title: {
    prefix: "NEXCORE — создаём ",
    accent1: "сайты",
    middle: ", ",
    beforeAccent2: "которые ",
    accent2: "приносят заявки",
  },
  description:
    "Проектируем быстрые продающие лендинги и сайты для бизнеса. Продуманная структура, адаптив под телефоны, базовое SEO и подключение аналитики — без шаблонных решений.",
  buttons: {
    primary: "Смотреть услуги и цены",
    telegram: "Написать в Telegram",
  },
  trustItems: [
    { icon: "palette", text: "Индивидуальный дизайн" },
    { icon: "shield", text: "Фиксированная смета" },
    { icon: "file", text: "Договор и чек (НПД)" },
  ],
  form: {
    title: "Обсудим ваш проект?",
    subtitle:
      "Оставьте контакт — свяжемся в Telegram или по телефону, изучим задачу и подготовим расчёт стоимости.",
    nameLabel: "Ваше имя",
    namePlaceholder: "Как к вам обращаться?",
    contactLabel: "Телефон или Telegram",
    contactPlaceholder: "@username или +375 (29) 123-45-67",
    serviceLabel: "Какая задача стоит?",
    serviceOptions: [
      { value: "landing", label: "Лендинг под ключ" },
      { value: "multipage", label: "Многостраничный сайт" },
      { value: "redesign", label: "Интеграции / Доработка" },
      { value: "other", label: "Другая задача" },
    ],
    submitText: "Получить расчёт",
    submittingText: "Отправляю...",
    footnote: "Отвечаем лично в мессенджере • Без спама и навязчивых звонков",
  },
} as const;