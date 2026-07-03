'use client';

import ScrollReveal from '@/components/motion/ScrollReveal';

export default function ShopHeader() {
  return (
    <section className="px-gutter pt-6 pb-4">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <h1 className="text-display-lg-mobile md:text-display-lg font-bold text-on-surface mb-3">
            AICE Ice Cream Store
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-xl mb-6">
            Discover a premium collection of refreshing AICE ice cream. From chewy
            Mochi to classic sticks, perfect for every craving.
          </p>
          <div className="inline-flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-full text-label-md">
            <span className="material-symbols-outlined text-sm">schedule</span>
            Open until 21:00
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
