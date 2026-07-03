'use client';

import Image from 'next/image';
import ScrollReveal from '@/components/motion/ScrollReveal';
import StaggerContainer, { StaggerItem } from '@/components/motion/StaggerContainer';

const ATK_PRODUCTS = [
  {
    name: 'Kertas A4 80gr',
    status: 'Tersedia',
    price: 'Rp 55.000 / Rim',
    image: '/img/kertas-a4.webp',
  },
  {
    name: 'Stopmap Folio',
    status: 'Tersedia',
    price: 'Rp 2.500 / pcs',
    image: '/img/stopmap-folio.jpg',
  },
  {
    name: 'Pulpen Gel 0.5',
    status: 'Limited Stock',
    price: 'Rp 4.500',
    image: '/img/pulpen-gel.webp',
  },
  {
    name: 'Aice Mochi',
    status: 'Fresh Stock',
    price: 'Rp 3.500',
    image: '/img/Mochi.png',
  },
];

export default function AtkRecommendations() {
  return (
    <section className="mt-8">
      <ScrollReveal>
        <h3 className="text-headline-lg font-bold text-on-surface mb-6">
          Rekomendasi ATK
        </h3>
      </ScrollReveal>

      <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {ATK_PRODUCTS.map((product) => (
          <StaggerItem key={product.name}>
            <div className="group cursor-pointer">
              <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-surface-container-low">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h4 className="text-label-md font-semibold text-on-surface">
                {product.name}
              </h4>
              <p className="text-label-sm text-on-surface-variant">{product.status}</p>
              <p className="text-label-md font-bold text-primary mt-1">
                {product.price}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
