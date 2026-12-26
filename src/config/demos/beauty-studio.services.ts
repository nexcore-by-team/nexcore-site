import type { BeautyService } from './beauty-studio.types';

export const BEAUTY_SERVICES: readonly BeautyService[] = [
  {
    id: 'hair-cut',
    category: 'hair',
    title: 'Женская стрижка и укладка',
    durationMin: 90,
    priceByn: 95,
    description:
      'Диагностика волос, стрижка под форму лица и укладка на выбранный образ.',
    popular: true,
  },
  {
    id: 'hair-color',
    category: 'hair',
    title: 'Окрашивание AirTouch',
    durationMin: 180,
    priceByn: 320,
    description:
      'Мягкие растяжки цвета без чётких границ, бережное осветление и уход после.',
    popular: true,
  },
  {
    id: 'hair-care',
    category: 'hair',
    title: 'Реконструкция волос Davines',
    durationMin: 60,
    priceByn: 140,
    description:
      'Глубокое восстановление изнутри: гладкость, блеск и плотность волоса.',
  },
  {
    id: 'nails-manicure',
    category: 'nails',
    title: 'Маникюр + гель-лак',
    durationMin: 90,
    priceByn: 85,
    description:
      'Аккуратный аппаратный маникюр, укрепление и стойкое покрытие ухаживающим гелем.',
    popular: true,
  },
  {
    id: 'nails-pedicure',
    category: 'nails',
    title: 'Педикюр + покрытие',
    durationMin: 120,
    priceByn: 110,
    description:
      'Комбинированный педикюр с уходом за кожей стоп и стойким покрытием.',
  },
  {
    id: 'cosmo-clean',
    category: 'cosmetology',
    title: 'Ультразвуковая чистка лица',
    durationMin: 75,
    priceByn: 130,
    description:
      'Деликатное очищение пор, снятие воспалений и увлажняющая маска в финале.',
  },
  {
    id: 'cosmo-botox',
    category: 'cosmetology',
    title: 'Ботулинотерапия, 1 зона',
    durationMin: 45,
    priceByn: 290,
    description:
      'Разглаживание мимических морщин препаратом премиум-класса после консультации.',
    popular: true,
  },
  {
    id: 'cosmo-peel',
    category: 'cosmetology',
    title: 'Миндальный пилинг',
    durationMin: 50,
    priceByn: 150,
    description:
      'Мягкое обновление кожи, выравнивание тона и сияние без длительной реабилитации.',
  },
  {
    id: 'brows-shape',
    category: 'brows',
    title: 'Коррекция и окрашивание бровей',
    durationMin: 60,
    priceByn: 65,
    description:
      'Архитектура бровей с учётом черт лица, окрашивание краской или хной.',
    popular: true,
  },
  {
    id: 'brows-lash',
    category: 'brows',
    title: 'Ламинирование ресниц',
    durationMin: 75,
    priceByn: 90,
    description:
      'Изящный изгиб и видимая густота своих ресниц без наращивания.',
  },
];

export const BEAUTY_TIME_SLOTS: readonly string[] = [
  '10:00',
  '11:30',
  '13:00',
  '15:00',
  '17:30',
  '19:00',
];
