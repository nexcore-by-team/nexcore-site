import {
  AUTO_EXTRA_SERVICES,
  AUTO_SITE,
  VEHICLE_TYPES,
  WHEEL_RADII,
  type AutoBranch,
  type AutoExtraService,
  type AutoExtraServiceCategory,
  type AutoVehicleType,
  type AutoVehicleTypeId,
  type AutoWheelRadius,
  type AutoWheelRadiusId,
} from '@/config/demos/auto-service';

export interface AutoEstimateInput {
  vehicleType: AutoVehicleTypeId;
  wheelRadius: AutoWheelRadiusId;
  includeFullTireSwap: boolean;
  extraServiceIds: readonly string[];
}

export interface AutoEstimate {
  vehicleType: AutoVehicleType;
  wheelRadius: AutoWheelRadius;
  tireSwapIncluded: boolean;
  tireSwapPrice: number;
  extras: readonly AutoExtraService[];
  extrasTotal: number;
  totalByn: number;
  durationMin: number;
}

export function findAutoVehicleType(
  id: string,
): AutoVehicleType | undefined {
  return VEHICLE_TYPES.find((item) => item.id === id);
}

export function findAutoWheelRadius(
  id: string,
): AutoWheelRadius | undefined {
  return WHEEL_RADII.find((item) => item.id === id);
}

export function findAutoBranch(id: string): AutoBranch | undefined {
  return AUTO_SITE.branches.find((branch) => branch.id === id);
}

export function getAutoExtraServices(
  ids: readonly string[],
): AutoExtraService[] {
  const selected = new Set(ids);
  return AUTO_EXTRA_SERVICES.filter((service) => selected.has(service.id));
}

export function getAutoExtraServiceCategoryLabel(
  category: AutoExtraServiceCategory,
): string {
  return category === 'tire' ? 'Шиномонтаж' : 'Слесарный цех';
}

export function calculateAutoEstimate(input: AutoEstimateInput): AutoEstimate {
  const vehicleType =
    findAutoVehicleType(input.vehicleType) ?? VEHICLE_TYPES[0];
  const wheelRadius =
    findAutoWheelRadius(input.wheelRadius) ?? WHEEL_RADII[0];
  const tireSwapIncluded = input.includeFullTireSwap;
  const tireSwapPrice = tireSwapIncluded
    ? Math.round(wheelRadius.basePriceByn * vehicleType.multiplier)
    : 0;
  const extras = getAutoExtraServices(input.extraServiceIds);
  const extrasTotal = extras.reduce(
    (sum, service) => sum + service.priceByn,
    0,
  );
  const baseDurationMin = tireSwapIncluded ? wheelRadius.durationMin : 0;
  const durationMin = extras.reduce(
    (sum, service) => sum + service.durationMin,
    baseDurationMin,
  );

  return {
    vehicleType,
    wheelRadius,
    tireSwapIncluded,
    tireSwapPrice,
    extras,
    extrasTotal,
    totalByn: tireSwapPrice + extrasTotal,
    durationMin,
  };
}

export function getAutoBaysNoun(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return 'пост';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return 'поста';
  }
  return 'постов';
}

export function formatAutoDuration(totalMin: number): string {
  if (totalMin <= 0) return '—';

  const hours = Math.floor(totalMin / 60);
  const minutes = totalMin % 60;
  if (hours === 0) return `${minutes} мин`;
  return minutes === 0 ? `${hours} ч` : `${hours} ч ${minutes} мин`;
}

export function formatAutoDate(dateValue: string): string {
  const date = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateValue;

  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function generateAutoWorkOrderCode(): string {
  return `AG-${Math.floor(1000 + Math.random() * 9000)}`;
}
