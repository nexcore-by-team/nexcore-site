export type BeautyCategoryId =
  | 'all'
  | 'hair'
  | 'nails'
  | 'cosmetology'
  | 'brows';

export type BeautyServiceCategory = Exclude<BeautyCategoryId, 'all'>;

export interface BeautyCategory {
  id: BeautyCategoryId;
  label: string;
}

export interface BeautyNavLink {
  label: string;
  href: string;
}

export interface BeautyMetric {
  value: string;
  label: string;
}

export interface BeautySite {
  brand: string;
  tagline: string;
  address: string;
  hours: string;
  phone: string;
  phoneHref: string;
  instagramHandle: string;
  instagramUrl: string;
  description: string;
  nav: readonly BeautyNavLink[];
  bookingCta: string;
}

export interface BeautyHero {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  imageAlt: string;
  metrics: readonly BeautyMetric[];
}

export interface BeautyService {
  id: string;
  category: BeautyServiceCategory;
  title: string;
  durationMin: number;
  priceByn: number;
  description: string;
  popular?: boolean;
}

export interface BeautyMaster {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialtyCategories: readonly BeautyServiceCategory[];
  rating: number;
  image: string;
}

export interface BeautyReview {
  id: string;
  author: string;
  date: string;
  service: string;
  text: string;
}

export interface BeautyFaqItem {
  id: string;
  question: string;
  answer: string;
}
