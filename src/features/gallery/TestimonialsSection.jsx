import TestimonialCard from '@/components/ui/TestimonialCard';
import ScrollReveal from '@/components/motion/ScrollReveal';
import StaggerContainer, { StaggerItem } from '@/components/motion/StaggerContainer';

const TESTIMONIALS = [
  {
    name: 'Siti Rahayu',
    role: 'Arsitek Utama',
    rating: 5,
    quote:
      'Hasil cetak blueprint-nya sangat presisi dan cepat. Pelayanan sangat profesional dan harganya sangat kompetitif untuk kualitas sebagus ini.',
  },
  {
    name: 'Budi Santoso',
    role: 'Mahasiswa Aktif',
    rating: 5,
    quote:
      'Hardcover skripsi saya selesai tepat waktu dan hasilnya sangat rapi. Staffnya sangat membantu saat proses layouting.',
  },
  {
    name: 'Anwar Hakim',
    role: 'Direktur Operasional',
    rating: 5,
    quote:
      'Kebutuhan ATK kantor kami selalu dipenuhi oleh SS Barokah. Produk berkualitas dan pengiriman yang selalu on-time.',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="px-gutter py-section-padding-mobile">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <div className="text-center mb-8">
            <h2 className="text-headline-lg font-bold text-on-surface mb-2">
              Testimoni Pelanggan
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Apa kata mereka tentang pengalaman profesional di SS Barokah.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <StaggerItem key={testimonial.name}>
              <TestimonialCard
                name={testimonial.name}
                role={testimonial.role}
                rating={testimonial.rating}
                quote={testimonial.quote}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
