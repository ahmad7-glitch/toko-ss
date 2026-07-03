'use client';

import PriceRow from '@/components/ui/PriceRow';
import ScrollReveal from '@/components/motion/ScrollReveal';

const PRICE_SECTIONS = [
  {
    title: 'Fotokopi & Print Dokumen',
    icon: 'content_copy',
    rows: [
      { service: 'Fotokopi B/W (A4/F4)', price: 'Rp 250 / lbr' },
      { service: 'Fotokopi Warna (A4/F4)', price: 'Rp 1.500 / lbr' },
      { service: 'Print Hitam Putih', price: 'Rp 500 / lbr' },
      { service: 'Print Warna (Teks/Gambar Sedang)', price: 'Rp 2.000 / lbr' },
      { service: 'Print Warna (Full Page/High Res)', price: 'Rp 5.000 / lbr' },
    ],
  },
  {
    title: 'Jilid & Finishing',
    icon: 'menu_book',
    rows: [
      { service: 'Jilid Spiral Kawat', price: 'Mulai Rp 15rb' },
      { service: 'Jilid Spiral Plastik', price: 'Mulai Rp 10rb' },
      { service: 'Hardcover Lux', price: 'Rp 45.000' },
      { service: 'Jilid Skripsi (Kilat)', price: 'Rp 35.000' },
      { service: 'Laminating (A4/F4)', price: 'Rp 5.000' },
      { service: 'Laminating KTP/Kartu', price: 'Rp 2.000' },
    ],
  },
];

export default function PriceTable() {
  return (
    <div className="space-y-8">
      {PRICE_SECTIONS.map((section) => (
        <ScrollReveal key={section.title}>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-2xl">
                {section.icon}
              </span>
              <h3 className="text-headline-lg font-bold text-on-surface">
                {section.title}
              </h3>
            </div>
            <div className="divide-y divide-outline-variant/30">
              {section.rows.map((row) => (
                <PriceRow
                  key={row.service}
                  service={row.service}
                  price={row.price}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
