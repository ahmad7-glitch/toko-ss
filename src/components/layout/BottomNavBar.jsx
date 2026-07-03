'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BOTTOM_NAV_ITEMS } from '@/lib/constants';

export default function BottomNavBar() {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-base pb-stack-sm pt-base bg-surface border-t border-outline-variant shadow-lg rounded-t-xl"
      aria-label="Bottom navigation"
    >
      {BOTTOM_NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center px-4 py-1 transition-all duration-200 ${
              isActive
                ? 'bg-primary-container text-on-primary-container rounded-full scale-90'
                : 'text-on-surface-variant hover:text-primary'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            <span
              className={`material-symbols-outlined ${isActive ? 'filled' : ''}`}
            >
              {item.icon}
            </span>
            <span className="text-label-sm">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
