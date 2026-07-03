'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem, EASE_PREMIUM } from '@/lib/motion';
import CTAButton from '@/components/ui/CTAButton';
import { BUSINESS } from '@/lib/constants';

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/img/HeroSection.jpeg"
          alt="SS Barokah store interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-background" />
      </div>

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-gutter max-w-3xl mx-auto"
      >
        <motion.h1
          variants={staggerItem}
          className="text-display-lg-mobile md:text-display-lg text-white mb-6 leading-tight"
        >
          Semua Kebutuhan Fotokopi &{' '}
          <span className="text-primary-fixed">Percetakan</span> Dalam Satu Tempat
        </motion.h1>

        <motion.p
          variants={staggerItem}
          className="text-body-lg text-white/80 mb-10 max-w-xl mx-auto"
        >
          Layanan profesional untuk dokumen, desain, hingga kebutuhan ATK harian
          Anda dengan kualitas premium dan kecepatan kilat.
        </motion.p>

        <motion.div
          variants={staggerItem}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <CTAButton href="/services" icon="print">
            Print Sekarang
          </CTAButton>
          <CTAButton
            variant="secondary"
            href={BUSINESS.whatsappUrl}
            external
            icon="chat"
            className="border-white/70 text-white hover:bg-white/10"
          >
            Hubungi WhatsApp
          </CTAButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
