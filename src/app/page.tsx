import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { BenefitsSection } from '@/components/sections/BenefitsSection';
import { CtaSection } from '@/components/sections/CtaSection';

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <HeroSection />
      <ServicesGrid />
      <BenefitsSection />
      <CtaSection />
    </main>
  );
}
