import type { AutoHero, AutoSite } from './auto-service.types';

export const AUTO_SITE: AutoSite = {
  brand: 'APEX GARAGE',
  tagline: 'Автосервис и шиномонтаж инженерного уровня в Минске',
  emergencyLabel: 'Аварийная диспетчерская 24/7',
  emergencyPhone: '+375 (29) 555-24-24',
  emergencyPhoneHref: 'tel:+375295552424',
  description:
    'APEX GARAGE — два современных сервисных комплекса в Минске: шиномонтаж R13–R22, правка дисков, ремонт подвески и тормозов, плановое ТО и компьютерная 3D-диагностика. Официальный заказ-наряд и гарантия 12 месяцев.',
  demoNotice:
    'Демо-лендинг NEXCORE: онлайн-запись имитируется, оплата не списывается.',
  nav: [
    { label: 'Услуги', href: '#services' },
    { label: 'Калькулятор', href: '#calculator' },
    { label: 'Филиалы', href: '#branches' },
    { label: 'Вопросы', href: '#faq' },
  ],
  bookingCta: 'Записаться в бокс',
  branches: [
    {
      id: 'west',
      name: 'APEX GARAGE Запад',
      address: 'г. Минск, ул. Притыцкого, 156, корп. 2',
      hours: 'Ежедневно 08:00 – 22:00',
      baysCount: 6,
    },
    {
      id: 'east',
      name: 'APEX GARAGE Восток',
      address: 'г. Минск, ул. Ваупшасова, 24А',
      hours: 'Ежедневно 09:00 – 21:00',
      baysCount: 4,
    },
  ],
};

export const AUTO_HERO: AutoHero = {
  badge: 'Запись без очередей • Гарантия 12 месяцев',
  title: 'Точный ремонт.',
  titleAccent: 'Без лишних слов и сюрпризов в счёте',
  subtitle:
    'APEX GARAGE — инженерный автосервис и шиномонтаж в Минске. Подбираем работы по регламенту производителя, согласуем смету до подъёма автомобиля и выдаём официальный заказ-наряд с гарантией.',
  primaryCta: 'Рассчитать стоимость и записаться',
  secondaryCta: 'Услуги и цены',
  imageAlt:
    'Техническая иллюстрация подъёмника с автомобилем и схемой колеса в фирменных цветах APEX GARAGE',
  metrics: [
    { value: 'от 25 мин', label: 'полный шиномонтаж 4 колёс R13–R22' },
    {
      value: 'Hofmann & Hunter 3D',
      label: 'стенды балансировки и развал-схождения',
    },
    {
      value: '12 месяцев',
      label: 'гарантия на работы, официальный заказ-наряд и чек',
    },
  ],
};
