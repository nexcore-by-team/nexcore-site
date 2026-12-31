import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { BenefitsSection } from '@/components/sections/BenefitsSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { SectionDivider } from '@/components/shared/SectionDivider';
import { createPageMetadata, homeDescription, homeTitle } from '@/config/seo';
import { homeStructuredData, serializeJsonLd } from '@/lib/seo/structured-data';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: homeTitle,
    description: homeDescription,
    path: '/',
  });
}

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeStructuredData()) }}
      />
      <HeroSection />
      <SectionDivider />
      <ServicesGrid />
      <SectionDivider />
      <BenefitsSection />
      <SectionDivider />
      <ProcessSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <FaqSection />
      <SectionDivider />
      <ContactSection />
      <SectionDivider />
    </main>
  );
}
