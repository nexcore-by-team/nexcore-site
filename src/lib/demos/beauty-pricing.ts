import {
  BEAUTY_CATEGORIES,
  BEAUTY_MASTERS,
  BEAUTY_SERVICES,
  type BeautyMaster,
  type BeautyService,
  type BeautyServiceCategory,
} from '@/config/demos/beauty-studio';

export interface BeautyPriceBreakdown {
  base: number;
  discount: number;
  final: number;
}

export function findBeautyService(serviceId: string): BeautyService | undefined {
  return BEAUTY_SERVICES.find((service) => service.id === serviceId);
}

export function findBeautyMaster(masterId: string): BeautyMaster | undefined {
  return BEAUTY_MASTERS.find((master) => master.id === masterId);
}

export function getBeautyMastersForService(
  serviceId: string | undefined,
): readonly BeautyMaster[] {
  const service = findBeautyService(serviceId ?? '');
  if (!service) return [];

  return BEAUTY_MASTERS.filter((master) =>
    master.specialtyCategories.includes(service.category),
  );
}

export function getBeautyCategoryLabel(category: BeautyServiceCategory): string {
  return (
    BEAUTY_CATEGORIES.find((item) => item.id === category)?.label ?? category
  );
}

export function calculateBeautyPrice(
  service: BeautyService,
  firstVisitPromo: boolean,
): BeautyPriceBreakdown {
  const base = service.priceByn;
  const discount = firstVisitPromo ? Math.round(base * 0.15) : 0;

  return { base, discount, final: base - discount };
}

export function formatBeautyDuration(durationMin: number): string {
  if (durationMin < 60) return `${durationMin} мин`;

  const hours = Math.floor(durationMin / 60);
  const minutes = durationMin % 60;
  return minutes === 0 ? `${hours} ч` : `${hours} ч ${minutes} мин`;
}

export function formatBeautyDate(dateValue: string): string {
  const date = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateValue;

  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function generateBeautyBookingCode(): string {
  return `LM-${Math.floor(1000 + Math.random() * 9000)}`;
}
