import type { BeautyMaster } from './beauty-studio.types';

export const BEAUTY_MASTERS: readonly BeautyMaster[] = [
  {
    id: 'anna',
    name: 'Анна Верещагина',
    role: 'Топ-стилист и колорист',
    experience: '9 лет практики',
    specialtyCategories: ['hair'],
    image: '/demos/beauty-studio/master-anna.svg',
  },
  {
    id: 'elena',
    name: 'Елена Морозова',
    role: 'Мастер ногтевого сервиса',
    experience: '7 лет практики',
    specialtyCategories: ['nails'],
    image: '/demos/beauty-studio/master-elena.svg',
  },
  {
    id: 'sofia',
    name: 'София Левина',
    role: 'Косметолог-эстетист',
    experience: '6 лет практики',
    specialtyCategories: ['cosmetology', 'brows'],
    image: '/demos/beauty-studio/master-sofia.svg',
  },
];
