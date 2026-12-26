export type AutoVehicleTypeId = 'sedan' | 'suv' | 'minivan';

export type AutoWheelRadiusId = 'r13_15' | 'r16_17' | 'r18_19' | 'r20_22';

export type AutoExtraServiceCategory = 'tire' | 'repair';

export type AutoWorkshopIconName = 'Disc3' | 'Wrench' | 'Droplets' | 'ScanLine';

export interface AutoNavLink {
  label: string;
  href: string;
}

export interface AutoBranch {
  id: string;
  name: string;
  address: string;
  hours: string;
  baysCount: number;
}

export interface AutoSite {
  brand: string;
  tagline: string;
  emergencyLabel: string;
  emergencyPhone: string;
  description: string;
  demoNotice: string;
  nav: readonly AutoNavLink[];
  bookingCta: string;
  branches: readonly AutoBranch[];
}

export interface AutoMetric {
  value: string;
  label: string;
}

export interface AutoHero {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  imageAlt: string;
  metrics: readonly AutoMetric[];
}

export interface AutoVehicleType {
  id: AutoVehicleTypeId;
  label: string;
  description: string;
  multiplier: number;
}

export interface AutoWheelRadius {
  id: AutoWheelRadiusId;
  label: string;
  basePriceByn: number;
  durationMin: number;
}

export interface AutoExtraService {
  id: string;
  title: string;
  priceByn: number;
  durationMin: number;
  category: AutoExtraServiceCategory;
  description: string;
}

export interface AutoWorkshopDirection {
  id: string;
  title: string;
  description: string;
  startingPriceByn: number;
  durationHint: string;
  icon: AutoWorkshopIconName;
  highlights: readonly string[];
}

export interface AutoVisualCallout {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  stats: readonly AutoMetric[];
}

export type AutoStandardIcon = 'Wrench' | 'Camera' | 'FileCheck2';

export interface AutoStandard {
  id: string;
  icon: AutoStandardIcon;
  title: string;
  description: string;
}

export interface AutoFaqItem {
  id: string;
  question: string;
  answer: string;
}
