'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { staggerItem } from '@/lib/motion';

export default function ProductCard({
  image,
  name,
  description,
  price,
  stock = 'Tersedia',
  badge,
  rating,
  className = '',
}) {
  const isAvailable = stock === 'Tersedia';

  return (
    <motion.div
      variants={staggerItem}
      className={`group cursor-pointer ${className}`}
    >
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-surface-container-low">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {badge && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-label-sm text-primary px-3 py-1 rounded-full font-semibold shadow-sm">
            {badge}
          </span>
        )}
      </div>

      <div className="flex justify-between items-start gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="text-label-md font-semibold text-on-surface truncate">
            {name}
          </h3>
          <p className="text-[13px] text-on-surface-variant truncate">{description}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <span className="text-label-sm text-on-surface-variant">Rp</span>
          <span className="text-label-md font-bold text-primary ml-1">
            {typeof price === 'number' ? price.toLocaleString('id-ID') : price}
          </span>
        </div>
      </div>

      {rating !== undefined && (
        <div className="flex items-center gap-1 mt-1">
          <span className="material-symbols-outlined filled text-primary text-sm">
            star
          </span>
          <span className="text-label-sm text-on-surface">{rating}</span>
        </div>
      )}

      <div className="flex items-center gap-1.5 mt-1">
        <span
          className={`w-2 h-2 rounded-full ${
            isAvailable ? 'bg-secondary' : 'bg-outline'
          }`}
        />
        <span className="text-label-sm text-on-surface-variant">
          Stok: {stock}
        </span>
      </div>
    </motion.div>
  );
}
