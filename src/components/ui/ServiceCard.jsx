'use client';

import { motion } from 'framer-motion';
import { staggerItem } from '@/lib/motion';

export default function ServiceCard({ icon, title, description, meta = [], className = '' }) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -4, scale: 1.01 }}
      className={`bg-surface-container-lowest border border-outline-variant p-stack-lg rounded-2xl transition-shadow cursor-pointer
        hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 group ${className}`}
    >
      <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-stack-md group-hover:bg-primary/10 transition-colors">
        <span className="material-symbols-outlined text-primary text-2xl">
          {icon}
        </span>
      </div>
      <h3 className="text-headline-lg font-semibold text-on-surface mb-stack-sm">
        {title}
      </h3>
      <p className="text-body-md text-on-surface-variant mb-stack-md">
        {description}
      </p>
      {meta.length > 0 && (
        <div className="flex flex-wrap gap-4 text-label-sm text-outline">
          {meta.map((item, index) => (
            <span key={index} className="flex items-center gap-1">
              {item.icon && (
                <span className="material-symbols-outlined text-sm">
                  {item.icon}
                </span>
              )}
              {item.text}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
