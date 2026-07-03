'use client';

import Image from 'next/image';
import ScrollReveal from '@/components/motion/ScrollReveal';
import { BUSINESS } from '@/lib/constants';

export default function MapSection() {
  return (
    <ScrollReveal>
      <div className="relative rounded-2xl overflow-hidden border border-outline-variant">
        <div className="relative aspect-video md:aspect-[21/9]">
          <Image
            src="/img/map-section.png"
            alt="Map showing SS Barokah location"
            fill
            sizes="100vw"
            className="object-cover grayscale"
          />
          {/* Location pin */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <span className="material-symbols-outlined filled text-primary text-4xl drop-shadow-lg">
                location_on
              </span>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary/30 rounded-full animate-ping" />
            </div>
          </div>
        </div>

        {/* Glass overlay card */}
        <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:bottom-4 md:w-80">
          <div className="glass-card rounded-xl p-4 border border-outline-variant/30">
            <div className="flex items-center gap-1 mb-2">
              <span className="material-symbols-outlined filled text-primary text-sm">
                star
              </span>
              <span className="text-label-md font-bold text-on-surface">{BUSINESS.rating}</span>
              <span className="text-label-sm text-on-surface-variant ml-1">{BUSINESS.reviewCount} ulasan di Google Maps</span>
            </div>
            <p className="text-body-sm text-on-surface-variant mb-3">
              {BUSINESS.locationPlusCode}
            </p>
            <a
              href={BUSINESS.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-lg text-label-md hover:opacity-90 transition-opacity w-full justify-center"
            >
              <span className="material-symbols-outlined text-sm">directions</span>
              Buka Google Maps
            </a>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
