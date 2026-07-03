'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, EASE_PREMIUM } from '@/lib/motion';

export default function GalleryHero() {
  return (
    <section className="relative h-[400px] md:h-[500px] overflow-hidden">
      <Image
        src="/img/HeroSection.jpeg"
        alt="Professional printing workspace"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 flex flex-col justify-center px-gutter"
      >
        <div className="max-w-[1280px] mx-auto w-full">
          <motion.p variants={staggerItem} className="text-primary-fixed text-label-md tracking-widest uppercase mb-4">
            PRECISION & QUALITY
          </motion.p>
          <motion.h1
            variants={staggerItem}
            className="text-display-lg-mobile md:text-display-lg text-white font-bold max-w-xl leading-tight"
          >
            Crafting Professional Impressions Since 2020.
          </motion.h1>
        </div>
      </motion.div>
    </section>
  );
}
