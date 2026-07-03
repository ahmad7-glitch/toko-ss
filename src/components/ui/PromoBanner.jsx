'use client';

import { motion } from 'framer-motion';

export default function PromoBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-secondary text-on-secondary text-center py-2 px-gutter text-label-sm flex items-center justify-center gap-2"
    >
      <span className="material-symbols-outlined text-sm animate-pulse">campaign</span>
      <span>
        Promo Berjalan: Diskon 15% Cetak Skripsi dan Penjilidan Hardcover s/d Akhir Bulan!
      </span>
    </motion.div>
  );
}
