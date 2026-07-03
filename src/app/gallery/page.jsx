import GalleryHero from '@/features/gallery/GalleryHero';
import MasonryGrid from '@/features/gallery/MasonryGrid';
import TestimonialsSection from '@/features/gallery/TestimonialsSection';
import CTASection from '@/features/gallery/CTASection';
import { FullFooter } from '@/components/layout/Footer';

export const metadata = {
  title: 'Galeri Portofolio',
  description:
    'Galeri portofolio SS Barokah. Lihat hasil cetak, jilid, dan desain profesional kami sejak 2010.',
};

export default function GalleryPage() {
  return (
    <>
      <GalleryHero />
      <MasonryGrid />
      <TestimonialsSection />
      <CTASection />
      <FullFooter />
    </>
  );
}
