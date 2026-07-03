'use client';

import SectionTitle from '@/components/ui/SectionTitle';
import ServiceCard from '@/components/ui/ServiceCard';
import StaggerContainer, { StaggerItem } from '@/components/motion/StaggerContainer';

const SERVICES = [
  {
    icon: 'content_copy',
    title: 'Fotocopy',
    description:
      'Penggandaan dokumen hitam/putih dan warna dengan mesin laser terbaru untuk hasil yang tajam dan presisi.',
    meta: [
      { icon: 'payments', text: 'Mulai Rp 200' },
      { icon: 'bolt', text: 'Kilat' },
    ],
  },
  {
    icon: 'description',
    title: 'Print & Dokumen',
    description:
      'Cetak skripsi, laporan, hingga presentasi dengan berbagai pilihan kertas berkualitas tinggi (HVS, Art Paper).',
    meta: [
      { icon: 'palette', text: 'Full Color' },
      { icon: 'straighten', text: 'A4/F4/A3' },
    ],
  },
  {
    icon: 'menu_book',
    title: 'Penjilidan (Jilid)',
    description:
      'Layanan jilid spiral, lakban, hingga hardcover lux untuk skripsi dan laporan tahunan perusahaan.',
    meta: [
      { icon: 'workspace_premium', text: 'Premium' },
      { icon: 'bolt', text: 'Rapid' },
    ],
  },
  {
    icon: 'scanner',
    title: 'Laminating & Scan',
    description:
      'Perlindungan dokumen penting Anda dan konversi ke format digital PDF dengan kualitas resolusi tinggi.',
    meta: [
      { icon: 'verified', text: 'Aman' },
      { icon: 'picture_as_pdf', text: 'PDF / JPG' },
    ],
  },
];

export default function ServicesSection() {
  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop px-gutter">
      <div className="max-w-[1280px] mx-auto">
        <SectionTitle
          label="PROFESSIONAL SERVICES"
          title="Layanan Percetakan"
          linkText="Lihat Semua Layanan"
          linkHref="/services"
          className="mb-stack-lg"
        />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {SERVICES.map((service) => (
            <StaggerItem key={service.title}>
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
                meta={service.meta}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
