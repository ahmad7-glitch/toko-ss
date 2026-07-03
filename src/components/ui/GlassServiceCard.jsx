'use client';

import { motion } from 'framer-motion';
import { staggerItem } from '@/lib/motion';

export default function GlassServiceCard({
  icon,
  title,
  description,
  ctaLabel = 'Estimasi Harga',
  onCta,
  className = '',
}) {
  return (
    <motion.div
      variants={staggerItem}
      className={`glass-card service-card-hover p-gutter rounded-2xl group cursor-pointer ${className}`}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-stack-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
        <span className="material-symbols-outlined text-2xl">{icon}</span>
      </div>
      <h3 className="text-headline-lg font-semibold text-on-surface mb-stack-sm">
        {title}
      </h3>
      <p className="text-body-md text-on-surface-variant mb-stack-md">
        {description}
      </p>
      {ctaLabel && (
        <button
          onClick={onCta}
          className="bg-secondary-container text-on-secondary-container text-label-md px-4 py-2 rounded-lg hover:opacity-90 transition-opacity active:scale-95 duration-200"
        >
          💬 {ctaLabel}
        </button>
      )}
    </motion.div>
  );
}
