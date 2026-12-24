import type {
  AutoExtraService,
  AutoVehicleType,
  AutoWheelRadius,
} from './auto-service.types';

export const VEHICLE_TYPES: readonly AutoVehicleType[] = [
  {
    id: 'sedan',
    label: 'Легковой',
    description: 'Седаны, хэтчбеки, универсалы',
    multiplier: 1,
  },
  {
    id: 'suv',
    label: 'Кроссовер / Внедорожник',
    description: 'SUV и рамные внедорожники',
    multiplier: 1.2,
  },
  {
    id: 'minivan',
    label: 'Микроавтобус',
    description: 'Минивэны и лёгкие коммерческие',
    multiplier: 1.35,
  },
];

export const WHEEL_RADII: readonly AutoWheelRadius[] = [
  { id: 'r13_15', label: 'R13 – R15', basePriceByn: 65, durationMin: 25 },
  { id: 'r16_17', label: 'R16 – R17', basePriceByn: 80, durationMin: 35 },
  { id: 'r18_19', label: 'R18 – R19', basePriceByn: 100, durationMin: 45 },
  { id: 'r20_22', label: 'R20 – R22', basePriceByn: 125, durationMin: 55 },
];

export const AUTO_TIME_SLOTS: readonly string[] = [
  '09:00',
  '11:00',
  '13:00',
  '15:00',
  '17:00',
  '19:00',
];

export const AUTO_EXTRA_SERVICES: readonly AutoExtraService[] = [
  {
    id: 'alignment-3d',
    title: '3D развал-схождение на стенде Hunter',
    priceByn: 65,
    durationMin: 40,
    category: 'repair',
    description:
      'Контроль геометрии всех четырёх колёс и распечатка параметров до и после регулировки.',
  },
  {
    id: 'diagnostics-3d',
    title: 'Компьютерная диагностика ЭБУ + подвески',
    priceByn: 45,
    durationMin: 30,
    category: 'repair',
    description:
      'Считывание ошибок блока управления и инструментальная проверка люфтов на подъёмнике.',
  },
  {
    id: 'oil-change',
    title: 'Замена масла и фильтров (работа)',
    priceByn: 40,
    durationMin: 35,
    category: 'repair',
    description:
      'Слив отработки, замена масляного и воздушного фильтров, регламентный осмотр снизу.',
  },
  {
    id: 'tire-storage',
    title: 'Сезонное хранение комплекта шин (6 мес.)',
    priceByn: 55,
    durationMin: 0,
    category: 'tire',
    description:
      'Маркированное хранение на стеллажах в сухом отапливаемом складе при +15…+20 °C.',
  },
  {
    id: 'ac-refill',
    title: 'Заправка и дезинфекция автокондиционера',
    priceByn: 75,
    durationMin: 40,
    category: 'repair',
    description:
      'Вакуумирование системы, заправка хладагентом и антибактериальная обработка испарителя.',
  },
];
