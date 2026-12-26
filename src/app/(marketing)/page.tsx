import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { DemoShowcaseSection } from '@/components/sections/DemoShowcaseSection';
import { BenefitsSection } from '@/components/sections/BenefitsSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { SectionDivider } from '@/components/shared/SectionDivider';

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <HeroSection />
      <SectionDivider />
      <ServicesGrid />
      <SectionDivider />
      <DemoShowcaseSection />
      <SectionDivider />
      <BenefitsSection />
      <SectionDivider />
      <ProcessSection />
      <SectionDivider />
      <FaqSection />
      <SectionDivider />
      <CtaSection />
      <SectionDivider />
    </main>
  );
}
