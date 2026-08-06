import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import StoriesSection from '@/components/StoriesSection';
import PricingSection from '@/components/PricingSection';
import ProcessSection from '@/components/ProcessSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <StoriesSection />
        <PricingSection />
        <ProcessSection />
      </main>
      <Footer />
    </div>
  );
}
