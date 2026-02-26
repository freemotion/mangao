import { LandingHeader } from '@/components/landing/LandingHeader';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { PublishingSection } from '@/components/landing/PublishingSection';
import { CommunitySection } from '@/components/landing/CommunitySection';
import { CTASection } from '@/components/landing/CTASection';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <>
      <LandingHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <PublishingSection />
        <CommunitySection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
