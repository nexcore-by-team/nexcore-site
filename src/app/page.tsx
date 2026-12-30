import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { BenefitsSection } from '@/components/sections/BenefitsSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SectionDivider } from '@/components/shared/SectionDivider';

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <ScrollReveal />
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
