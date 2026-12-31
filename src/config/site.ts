export const siteConfig = {
  name: 'NEXCORE',
  domain: 'nexcore.by',
  url: 'https://nexcore.by',
  description: 'Авторская веб-студия в Минске. Разработка сайтов для бизнеса в Беларуси: индивидуальный дизайн, техническое SEO, аналитика и интеграции.',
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
    { label: 'Преимущества', href: '/#benefits' },
    { label: 'Этапы', href: '/#process' },
    { label: 'О студии', href: '/#about' },
    { label: 'FAQ', href: '/#faq' },
    // Добавить по мере готовности разделов:
    // { label: 'Кейсы', href: '/#cases' },
    // { label: 'Блог', href: '/blog' },
  ],
  legal: {
    owner: 'Шахов Алексей Юрьевич',
    status: 'Плательщик налога на профессиональный доход (НПД)',
    unp: 'AC2352491',
    privacyHref: '/privacy',
    privacyLabel: 'Политика в отношении обработки персональных данных',
  },
} as const;
