'use client';

import Image from 'next/image';
import ScrollReveal from '@/components/motion/ScrollReveal';
import AiceProductCard from '@/components/ui/AiceProductCard';

const AICE_PRODUCTS = [
  {
    image:
      '/img/Mochi.png',
    name: 'AICE Mochi Strawberry',
    price: 3500,
    rating: 4.9,
    badge: 'Terlaris',
    brand: 'AICE',
    stock: 'Tersedia',
  },
];

export default function AicePreview() {
  return (
    <section className="py-section-padding-mobile px-gutter bg-surface-container-low/50">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant overflow-hidden">
            <div className="p-gutter md:p-stack-lg">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-headline-lg font-bold text-on-surface">
                    AICE Ice Cream Corner
                  </h2>
                  <p className="text-body-md text-on-surface-variant mt-1">
                    Sambil tunggu print, nikmati kesegaran AICE!
                  </p>
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden aspect-video md:aspect-[21/9] mb-6">
                <Image
                  src="/img/AicePreview.png"
                  alt="AICE ice cream collection"
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-primary text-on-primary px-3 py-1 rounded-full text-label-sm">
                  Terlaris
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-label-md font-semibold">
                    AICE Mochi Strawberry
                  </p>
                  <div className="flex items-center gap-1 text-label-sm text-on-surface-variant">
                    <span className="material-symbols-outlined filled text-primary text-sm">
                      star
                    </span>
                    <span>4.9</span>
                    <span className="mx-1">·</span>
                    <span>AICE</span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant mt-0.5">
                    Tersedia di Freezer Depan
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-label-sm text-on-surface-variant">Rp</p>
                  <p className="text-headline-lg font-bold text-primary">3.500</p>
                  <p className="text-label-sm text-on-surface-variant">Rp 5</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
