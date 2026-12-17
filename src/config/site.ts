export const siteConfig = {
  name: 'NEXCORE',
  domain: 'nexcore.by',
  url: 'https://nexcore.by',
  description:
    'Разработка продающих сайтов и веб-сервисов под ключ в Минске и СНГ',
  links: {
    telegram: 'https://t.me/nexcoreby',
    telegramLabel: 'Написать в Telegram',
    telegramShort: 'Telegram',
    instagram: 'https://www.instagram.com/nexcore.by/',
    instagramLabel: 'NEXCORE в Instagram',
    instagramShort: 'Instagram',
    email: 'hello.nexcoreby@gmail.com',
  },
  cta: {
    label: 'Обсудить проект',
    targetId: 'contact',
  },
  navItems: [
    { label: 'Услуги и цены', href: '/#services' },
    { label: "Преимущества", href: "/#benefits" },
    // Добавить по мере готовности разделов:
    // { label: "Кейсы", href: "/#cases" },
    // { label: "Этапы работы", href: "/#process" },
    // { label: "О нас", href: "/about" },
    // { label: "Блог", href: "/blog" },
    // { label: "FAQ", href: "/#faq" },
  ],
  legal: {
    owner: 'Шахов Алексей Юрьевич',
    status: 'Плательщик налога на профессиональный доход (НПД)',
    unp: 'AC2352491',
    privacyHref: '/privacy',
    privacyLabel: 'Политика конфиденциальности',
  },
} as const;
