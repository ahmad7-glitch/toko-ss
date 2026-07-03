'use client';

import { useState, useMemo } from 'react';
import ScrollReveal from '@/components/motion/ScrollReveal';
import { generateEstimationMessage, generateWhatsAppUrl } from '@/services/whatsapp';

const PRICE_OPTIONS = [
  { label: 'Fotokopi B/W (Rp 250)', value: 'Fotokopi B/W', price: 250 },
  { label: 'Fotokopi Warna (Rp 1.500)', value: 'Fotokopi Warna', price: 1500 },
  { label: 'Print Hitam Putih (Rp 500)', value: 'Print B/W', price: 500 },
  { label: 'Print Warna Sedang (Rp 2.000)', value: 'Print Warna Sedang', price: 2000 },
  { label: 'Print Warna Full (Rp 5.000)', value: 'Print Warna Full', price: 5000 },
];

export default function EstimationCalculator() {
  const [selectedService, setSelectedService] = useState(PRICE_OPTIONS[0].value);
  const [quantity, setQuantity] = useState(1);

  const selectedOption = PRICE_OPTIONS.find((o) => o.value === selectedService);
  const total = useMemo(
    () => (selectedOption?.price || 0) * quantity,
    [selectedOption, quantity]
  );

  const handleOrder = () => {
    const message = generateEstimationMessage({
      service: selectedOption?.label || selectedService,
      quantity,
      total,
    });
    window.open(generateWhatsAppUrl(message), '_blank');
  };

  return (
    <ScrollReveal>
      <div className="bg-primary-container rounded-2xl p-6 md:p-8 sticky top-24 relative overflow-hidden">
        {/* Decorative blur gradient */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />

        <div className="relative z-10">
          <h3 className="text-headline-lg font-bold text-on-primary-container mb-6 text-center">
            Kalkulator Estimasi
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-label-md text-on-primary-container/80 mb-2 block">
                Pilih Layanan
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-surface-container-lowest text-on-surface rounded-xl px-4 py-3 border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-body-md"
              >
                {PRICE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-label-md text-on-primary-container/80 mb-2 block">
                Jumlah Halaman/Lbr
              </label>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full bg-surface-container-lowest text-on-surface rounded-xl px-4 py-3 border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors text-body-md"
              />
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-on-primary-container/10">
              <span className="text-label-md text-on-primary-container/80">
                Total Estimasi:
              </span>
              <span className="text-headline-lg font-bold text-on-primary-container">
                Rp {total.toLocaleString('id-ID')}
              </span>
            </div>

            <button
              onClick={handleOrder}
              className="w-full bg-secondary text-on-secondary py-4 rounded-xl font-semibold text-body-lg hover:opacity-90 transition-opacity active:scale-[0.98] duration-200 flex items-center justify-center gap-2"
            >
              🛒 Pesan via WhatsApp
            </button>

            <p className="text-xs text-on-primary-container/60 text-center">
              *Harga estimasi, belum termasuk biaya jilid.
            </p>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
