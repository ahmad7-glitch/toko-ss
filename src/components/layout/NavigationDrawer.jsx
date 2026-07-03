'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { DRAWER_NAV_ITEMS } from '@/lib/constants';
import { EASE_PREMIUM } from '@/lib/motion';

export default function NavigationDrawer({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="fixed inset-y-0 left-0 z-[70] flex flex-col p-stack-lg bg-surface h-full w-80 rounded-r-xl shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-primary-container rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-on-primary-container text-3xl">
                  storefront
                </span>
              </div>
              <div>
                <h2 className="text-[24px] text-primary font-semibold">SS Barokah</h2>
                <p className="text-on-surface-variant text-[12px]">
                  Premium Printing & Stationery
                </p>
              </div>
            </div>

            <nav className="space-y-2 flex-1">
              {DRAWER_NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${
                      isActive
                        ? 'text-primary font-bold bg-secondary-container/20'
                        : 'text-on-surface hover:bg-surface-container-high'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span
                      className={`material-symbols-outlined ${isActive ? 'filled' : ''}`}
                    >
                      {item.icon}
                    </span>
                    <span className="text-body-md">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-6 border-t border-outline-variant">
              <div className="bg-surface-container-low p-4 rounded-xl">
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  <span className="text-label-sm">Trusted Store</span>
                </div>
                <p className="text-[12px] text-on-surface-variant">
                  SS Barokah is an authorized AICE partner for quality assurance.
                </p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
