import type { EcoAddon, EcoCabin } from './eco-house.types';

export const ECO_CABINS: readonly EcoCabin[] = [
  {
    id: 'aframe',
    name: 'Сосновая стрела',
    tag: 'A-frame для двоих',
    area: '48 м²',
    capacity: 'до 4 гостей',
    pricePerNight: 260,
    features: [
      'Панорамное окно в лес',
      'Камин на дровах',
      'Терраса с видом на озеро',
      'Завтрак по запросу',
    ],
    image: '/demos/eco-house/cabin-aframe.svg',
  },
  {
    id: 'barnhouse',
    name: 'Тихий амбар',
    tag: 'Барнхаус для семьи',
    area: '76 м²',
    capacity: 'до 6 гостей',
    pricePerNight: 340,
    features: [
      'Две спальни и кухня-гостиная',
      'Финская сауна',
      'Большая терраса с гамаком',
      'Детская кроватка по запросу',
    ],
    image: '/demos/eco-house/cabin-barnhouse.svg',
  },
  {
    id: 'dome',
    name: 'Купол над Нарочью',
    tag: 'Геокупол у воды',
    area: '42 м²',
    capacity: 'до 3 гостей',
    pricePerNight: 290,
    features: [
      'Панорамный купол с видом на звёзды',
      'Печь-буржуйка',
      'Чил-аут у самой воды',
      'Завтрак в корзине',
    ],
    image: '/demos/eco-house/cabin-dome.svg',
  },
];

export const ECO_ADDONS: readonly EcoAddon[] = [
  {
    id: 'chan',
    title: 'Сибирский банный чан с пихтой',
    description:
      'Кедровый чан на дровах, пихтовые веники и травяной чай у костра.',
    price: 140,
    unit: 'per_day',
  },
  {
    id: 'sauna',
    title: 'Баня на дровах с вениками',
    description:
      'Два часа в жарко натопленной бане с дубовым и берёзовым вениками.',
    price: 110,
    unit: 'per_stay',
  },
  {
    id: 'breakfast',
    title: 'Фермерский завтрак в корзине',
    description:
      'Домашние сыры, яйца, свежий хлеб, мёд и ягодный морс — приносят к крыльцу.',
    price: 45,
    unit: 'per_day',
  },
];
