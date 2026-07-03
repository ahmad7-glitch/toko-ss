'use client';

import { useState } from 'react';
import CategoryFilter from '@/components/ui/CategoryFilter';
import GlassServiceCard from '@/components/ui/GlassServiceCard';
import StaggerContainer, { StaggerItem } from '@/components/motion/StaggerContainer';
import ScrollReveal from '@/components/motion/ScrollReveal';
import { generateWhatsAppUrl } from '@/services/whatsapp';

const CATEGORIES = [
  { id: 'all', label: 'Semua Layanan', icon: 'apps' },
  { id: 'digital', label: 'Digital Print', icon: 'print' },
  { id: 'finishing', label: 'Finishing', icon: 'menu_book' },
  { id: 'ppob', label: 'PPOB & Top Up', icon: 'payments' },
];

const SERVICES = [
  {
    category: 'digital',
    categoryLabel: 'Digital Print & Photocopy',
    accent: 'border-l-primary',
    items: [
      {
        icon: 'speed',
        title: 'Fotokopi High-Speed',
        description:
          'Fotokopi hitam putih atau warna dengan mesin Xerox produksi terbaru untuk hasil tajam dan presisi.',
      },
      {
        icon: 'description',
        title: 'Print Dokumen A4/F4',
        description:
          'Print laser jet untuk tugas, laporan, atau skripsi. Mendukung kertas HVS 70-80gr dan kertas khusus lainnya.',
      },
      {
        icon: 'photo',
        title: 'Print Foto & Poster',
        description:
          'Cetak foto berkualitas tinggi hingga ukuran A3+ dengan kertas Glossy atau Silky Professional.',
      },
    ],
  },
  {
    category: 'finishing',
    categoryLabel: 'Finishing & Binding',
    accent: 'border-l-tertiary',
    items: [
      {
        icon: 'auto_stories',
        title: 'Jilid Spiral & Mika',
        description:
          'Jilid profesional untuk modul, proposal, atau katalog bisnis dengan berbagai pilihan warna ring spiral.',
      },
      {
        icon: 'local_fire_department',
        title: 'Laminating Panas',
        description:
          'Melindungi dokumen penting Anda dari air dan debu dengan plastik laminasi tebal berkualitas tinggi.',
      },
    ],
  },
  {
    category: 'ppob',
    categoryLabel: 'PPOB & Top Up',
    accent: 'border-l-secondary',
    items: [
      {
        icon: 'bolt',
        title: 'Token PLN & Tagihan',
        description:
          'Pembayaran tagihan listrik, air (PDAM), internet, dan cicilan leasing dengan proses cepat.',
      },
      {
        icon: 'smartphone',
        title: 'Isi Pulsa & E-Wallet',
        description:
          'Top up saldo GoPay, OVO, Dana, ShopeePay, dan pengisian pulsa semua operator selular.',
      },
    ],
  },
];

export default function ServiceCatalog() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const handleEstimation = (title) => {
    const url = generateWhatsAppUrl(
      `Halo SS Barokah! Saya ingin estimasi harga untuk layanan: ${title}. Terima kasih!`
    );
    window.open(url, '_blank');
  };

  return (
    <section className="py-8 px-gutter">
      <div className="max-w-[1280px] mx-auto">
        <CategoryFilter
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          className="mb-8"
        />

        <div className="space-y-12">
          {filteredServices.map((group) => (
            <div key={group.category}>
              <ScrollReveal>
                <h3
                  className={`text-headline-lg font-bold text-on-surface mb-6 pl-4 border-l-4 ${group.accent}`}
                >
                  {group.categoryLabel}
                </h3>
              </ScrollReveal>

              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                {group.items.map((item) => (
                  <StaggerItem key={item.title}>
                    <GlassServiceCard
                      icon={item.icon}
                      title={item.title}
                      description={item.description}
                      onCta={() => handleEstimation(item.title)}
                    />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
