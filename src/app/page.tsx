import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { AdvantagesSection } from '@/components/sections/AdvantagesSection';
import { CtaSection } from '@/components/sections/CtaSection';

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <HeroSection />
      <ServicesGrid />
      <AdvantagesSection />
      <CtaSection />
    </main>
  );
}
