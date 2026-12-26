export interface EcoNavLink {
  label: string;
  href: string;
}

export interface EcoStat {
  value: string;
  label: string;
  note: string;
}

export interface EcoSite {
  brand: string;
  tagline: string;
  phone: string;
  location: string;
  nav: readonly EcoNavLink[];
  bookingCta: string;
  footer: {
    hours: string;
    address: string;
    disclaimer: string;
  };
}

export interface EcoHero {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  imageAlt: string;
  stats: readonly EcoStat[];
}

export interface EcoCabin {
  id: string;
  name: string;
  tag: string;
  area: string;
  capacity: string;
  pricePerNight: number;
  features: readonly string[];
  image: string;
}

export type EcoAddonUnit = 'per_stay' | 'per_day';

export interface EcoAddon {
  id: string;
  title: string;
  description: string;
  price: number;
  unit: EcoAddonUnit;
}

export type EcoExperienceIcon = 'TreePine' | 'Waves' | 'Telescope' | 'Flame';

export interface EcoExperience {
  id: string;
  icon: EcoExperienceIcon;
  title: string;
  season: string;
  description: string;
}

export type EcoInclusionIcon = 'BedDouble' | 'Coffee' | 'Flame' | 'Wifi';

export interface EcoInclusion {
  id: string;
  icon: EcoInclusionIcon;
  title: string;
  description: string;
}

export interface EcoFaqItem {
  id: string;
  question: string;
  answer: string;
}
