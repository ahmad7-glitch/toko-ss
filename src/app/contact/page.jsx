import ContactHero from '@/features/contact/ContactHero';
import MapSection from '@/features/contact/MapSection';
import BusinessHoursCard from '@/features/contact/BusinessHoursCard';
import ContactInfoCard from '@/features/contact/ContactInfoCard';
import FAQSection from '@/features/contact/FAQSection';
import { SimpleFooter } from '@/components/layout/Footer';

export const metadata = {
  title: 'Kontak & Lokasi',
  description:
    'Hubungi SS Barokah via WhatsApp, telepon, atau kunjungi toko kami. Lokasi strategis, parkir luas, buka setiap hari.',
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      {/* Bento Grid: Map + Details */}
      <section className="px-gutter py-8">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <MapSection />
          </div>
          <div className="lg:col-span-4 space-y-6">
            <BusinessHoursCard />
            <ContactInfoCard />
          </div>
        </div>
      </section>

      <FAQSection />
      <SimpleFooter />
    </>
  );
}
