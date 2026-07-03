'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { NAV_ITEMS } from '@/lib/constants';

export default function TopAppBar({ onMenuClick }) {
  const pathname = usePathname();
  const { isScrolled } = useScrollPosition();

  return (
    <header
      className={`glass-nav sticky top-0 z-50 border-b border-outline-variant flex justify-between items-center px-gutter py-stack-md w-full transition-shadow duration-300 ${
        isScrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="material-symbols-outlined text-primary hover:opacity-80 transition-opacity active:scale-95 duration-200"
          aria-label="Open navigation menu"
        >
          menu
        </button>
        <Link href="/" className="text-display-lg-mobile font-bold text-primary">
          SS Barokah
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`text-label-md transition-colors ${
              pathname === item.href
                ? 'text-primary font-bold'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container overflow-hidden border border-outline-variant">
        <Image
          src="/img/avatar.png"
          alt="SS Barokah profile"
          width={40}
          height={40}
          className="w-full h-full object-cover"
        />
      </div>
    </header>
  );
}
