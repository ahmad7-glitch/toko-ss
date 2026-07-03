'use client';

import Image from 'next/image';
import ScrollReveal from '@/components/motion/ScrollReveal';
import { BUSINESS, BUSINESS_HOURS } from '@/lib/constants';

export default function MapContactSection() {
  return (
    <section className="py-section-padding-mobile px-gutter">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <div className="bg-primary rounded-3xl p-8 md:p-12 text-on-primary overflow-hidden relative">
            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/5 rounded-full" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-white/5 rounded-full" />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-display-lg-mobile md:text-headline-xl font-bold mb-4">
                  Kunjungi Toko Kami
                </h2>
                <p className="text-on-primary/80 text-body-md mb-6">
                  {BUSINESS.address}. Lokasi strategis dengan parkir luas dan ruang tunggu.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary-fixed-dim mt-0.5">
                      schedule
                    </span>
                    <div>
                      <p className="font-semibold text-label-md">Jam Operasional</p>
                      {BUSINESS_HOURS.map((item, i) => (
                        <p key={i} className="text-on-primary/70 text-body-md">
                          {item.day}: {item.hours}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary-fixed-dim mt-0.5">
                      chat
                    </span>
                    <div>
                      <p className="font-semibold text-label-md">WhatsApp Business</p>
                      <p className="text-on-primary/70 text-body-md">{BUSINESS.phone}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/img/area-kasir.jpeg"
                  alt="SS Barokah store map location"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
