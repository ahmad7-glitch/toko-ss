import PromoBanner from '@/components/ui/PromoBanner';
import SearchBar from '@/components/ui/SearchBar';
import HeroSection from '@/features/home/HeroSection';
import ServicesSection from '@/features/home/ServicesSection';
import AicePreview from '@/features/home/AicePreview';
import MapContactSection from '@/features/home/MapContactSection';
import { SimpleFooter } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <PromoBanner />
      <HeroSection />
      <div className="relative -mt-8 z-20 px-gutter">
        <div className="max-w-2xl mx-auto">
          <SearchBar />
        </div>
      </div>
      <ServicesSection />
      <AicePreview />
      <MapContactSection />
      <SimpleFooter />
    </>
  );
}
