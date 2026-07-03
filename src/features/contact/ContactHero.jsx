'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/motion';
import CTAButton from '@/components/ui/CTAButton';
import { BUSINESS } from '@/lib/constants';

export default function ContactHero() {
  return (
    <section className="px-gutter py-8 md:py-12">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={staggerItem}
            className="inline-block bg-primary/10 text-primary text-label-md px-4 py-1.5 rounded-full mb-4"
          >
            CONTACT US
          </motion.span>
          <motion.h1
            variants={staggerItem}
            className="text-display-lg-mobile md:text-display-lg font-bold text-on-surface mb-4"
          >
            Get in touch for{' '}
            <span className="text-primary">expert precision</span>.
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="text-body-lg text-on-surface-variant mb-8 max-w-md"
          >
            Whether you need bulk printing, premium stationery, or technical price
            estimations, our team is ready to assist you in our professional studio.
          </motion.p>
          <motion.div
            variants={staggerItem}
            className="flex flex-col sm:flex-row gap-4"
          >
            <CTAButton
              variant="whatsapp"
              href={BUSINESS.whatsappUrl}
              external
              icon="chat"
            >
              WhatsApp Inquiry
            </CTAButton>
            <CTAButton variant="secondary" href={`tel:${BUSINESS.phoneClean}`}>
              📞 Call {BUSINESS.phone}
            </CTAButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative aspect-video md:aspect-square rounded-2xl overflow-hidden"
        >
          <Image
            src="/img/area-kasir.jpeg"
            alt="SS Barokah professional studio"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg">
              <p className="text-label-sm font-semibold text-on-surface flex items-center gap-1">
                <span className="material-symbols-outlined text-primary text-sm">
                  location_on
                </span>
                OUR FLAGSHIP LOCATION
              </p>
              <p className="text-body-md text-on-surface-variant">
                Jl. Raya Utama No. 42, Jakarta
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
