import type {
  AutoVisualCallout,
  AutoWorkshopDirection,
} from './auto-service.types';

export const AUTO_WORKSHOP_DIRECTIONS: readonly AutoWorkshopDirection[] = [
  {
    id: 'tire',
    title: 'Шиномонтаж и правка дисков',
    description:
      'R13–R22, балансировка Hofmann, аргонная правка литых и стальных дисков без перекраски.',
    startingPriceByn: 65,
    durationHint: 'от 25 минут',
    icon: 'Disc3',
    highlights: ['R13 – R22', 'Балансировка 4 колёс', 'Правка дисков'],
  },
  {
    id: 'suspension',
    title: 'Ремонт подвески и тормозов',
    description:
      'Амортизаторы, рычаги, сайлентблоки, тормозные колодки и диски по регламенту производителя.',
    startingPriceByn: 45,
    durationHint: 'от 40 минут',
    icon: 'Wrench',
    highlights: ['Диагностика ходовой', 'Тормозная система', 'Можно со своими деталями'],
  },
  {
    id: 'maintenance',
    title: 'Плановое ТО и масла',
    description:
      'Регламентное обслуживание с отметкой в сервисной книжке и подбором расходников по VIN.',
    startingPriceByn: 40,
    durationHint: 'от 35 минут',
    icon: 'Droplets',
    highlights: ['Масло и фильтры', 'Проверка жидкостей', 'Отметка в сервисной книжке'],
  },
  {
    id: 'diagnostics',
    title: 'Компьютерная диагностика',
    description:
      '3D-развал-схождение Hunter, чтение ошибок ЭБУ и инструментальная проверка подвески.',
    startingPriceByn: 45,
    durationHint: 'от 30 минут',
    icon: 'ScanLine',
    highlights: ['Стенд Hunter 3D', 'Распечатка до / после', 'Диагностика ЭБУ'],
  },
];

export const AUTO_VISUALS: readonly AutoVisualCallout[] = [
  {
    id: 'tire-bay',
    eyebrow: 'Шиномонтажный участок',
    title: 'Четыре колеса — один цикл без спешки',
    description:
      'Два монтажных стенда, автоматический балансировочный станок Hofmann и отдельный бокс для правки дисков. Комплект R16–R17 проходим за 35 минут.',
    image: '/demos/auto-service/tire-service.svg',
    imageAlt:
      'Чертёж колеса с протектором и балансировочным станком в графитово-оранжевой палитре',
    imageWidth: 1000,
    imageHeight: 700,
    stats: [
      { value: '2 поста', label: 'Монтаж и балансировка' },
      { value: '35 мин', label: 'Комплект R16 – R17' },
    ],
  },
  {
    id: 'diagnostics-3d',
    eyebrow: '3D-стенд Hunter',
    title: 'Видно геометрию, а не только «тянет влево»',
    description:
      'Считываем углы установки колёс и графики датчиков, а распечатку с параметрами до и после регулировки прикладываем к заказ-наряду.',
    image: '/demos/auto-service/diagnostics-3d.svg',
    imageAlt:
      'Схема 3D-развал-схождения и планшет компьютерной диагностики с графиком сигналов',
    imageWidth: 1000,
    imageHeight: 700,
    stats: [
      { value: '±0,01°', label: 'Точность замера' },
      { value: 'до / после', label: 'Протокол регулировки' },
    ],
  },
];
