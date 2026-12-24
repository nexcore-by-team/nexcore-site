export const siteConfig = {
  name: 'NEXCORE',
  domain: 'nexcore.by',
  url: 'https://nexcore.by',
  description:
    'Разработка продающих сайтов и веб-сервисов под ключ',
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
    { label: 'Примеры работ', href: '/#demos' },
    { label: 'Преимущества', href: '/#benefits' },
    { label: 'Этапы', href: '/#process' },
    { label: 'FAQ', href: '/#faq' },
    // Добавить по мере готовности разделов:
    // { label: 'Кейсы', href: '/#cases' },
    // { label: 'О нас', href: '/about' },
    // { label: 'Блог', href: '/blog' },
  ],
  legal: {
    owner: 'Шахов Алексей Юрьевич',
    status: 'Плательщик налога на профессиональный доход (НПД)',
    unp: 'AC2352491',
    privacyHref: '/privacy',
    privacyLabel: 'Политика конфиденциальности',
  },
} as const;
