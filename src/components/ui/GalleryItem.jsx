'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { staggerItem } from '@/lib/motion';

export default function GalleryItem({ image, title, category, variant = 'normal', className = '' }) {
  const variantClasses = {
    normal: '',
    tall: 'masonry-item-tall',
    wide: 'masonry-item-wide',
  };

  return (
    <motion.div
      variants={staggerItem}
      className={`relative rounded-xl overflow-hidden group cursor-pointer w-full h-full min-h-[200px] ${variantClasses[variant]} ${className}`}
    >
      <Image
        src={image}
        alt={title || 'Gallery item'}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-stack-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
        <div className="bg-white/90 backdrop-blur-md p-3 rounded-lg">
          {title && (
            <p className="text-label-md font-semibold text-on-surface">{title}</p>
          )}
          {category && (
            <p className="text-label-sm text-on-surface-variant">{category}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
