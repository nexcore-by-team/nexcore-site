import type {
  BeautyCategory,
  BeautyHero,
  BeautySite,
} from './beauty-studio.types';

export const BEAUTY_SITE: BeautySite = {
  brand: 'LUMIÈRE',
  tagline: 'Студия красоты и эстетики в центре Минска',
  address: 'г. Минск, ул. Киселёва, 18',
  hours: 'Ежедневно 09:00 – 21:00',
  phone: '+375 (29) 123-45-67',
  instagramHandle: '@lumiere.minsk',
  instagramUrl: 'https://instagram.com/lumiere.minsk',
  description:
    'Камерная студия красоты в центре Минска: авторские стрижки и окрашивание, ногтевой сервис, косметология и уход за бровями.',
  nav: [
    { label: 'Услуги', href: '#services' },
    { label: 'Мастера', href: '#masters' },
    { label: 'Стандарты', href: '#standards' },
    { label: 'Вопросы', href: '#faq' },
  ],
  bookingCta: 'Записаться',
};

export const BEAUTY_HERO: BeautyHero = {
  badge: 'Камерная студия красоты в центре Минска',
  title: 'Красота в деталях,',
  titleAccent: 'уверенность в каждом дне',
  subtitle:
    'LUMIÈRE — пространство, где забота о себе становится тихим ритуалом. Авторские стрижки, деликатное окрашивание, уход за лицом и руками от мастеров, которые слышат вас с полуслова.',
  primaryCta: 'Записаться онлайн',
  secondaryCta: 'Смотреть прайс',
  imageAlt:
    'Светлый интерьер студии красоты LUMIÈRE: зеркало в форме арки, кресло мастера и ваза с сухоцветами',
  detailImage: '/demos/beauty-studio/master-anna.svg',
  detailImageAlt:
    'Редакционная иллюстрация с портретом топ-стилиста LUMIÈRE в тёплой палитре студии',
  metrics: [
    { value: 'от 6 лет', label: 'опыт каждого мастера' },
    { value: 'Davines & Kérastase', label: 'премиум-косметика' },
    { value: '100%', label: 'стерильность по СанПиН' },
  ],
  philosophy: {
    title: 'Философия LUMIÈRE',
    quote:
      'Красота — это не громко. Это внимание к себе, тишина и детали, которые остаются с вами.',
    caption: 'Камерная студия в центре Минска — без спешки и лишних процедур',
  },
};

export const BEAUTY_CATEGORIES: readonly BeautyCategory[] = [
  { id: 'all', label: 'Все услуги' },
  { id: 'hair', label: 'Волосы' },
  { id: 'nails', label: 'Ногти' },
  { id: 'cosmetology', label: 'Косметология' },
  { id: 'brows', label: 'Брови и ресницы' },
];
