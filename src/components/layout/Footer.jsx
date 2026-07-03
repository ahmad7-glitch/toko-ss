'use client';

import Link from 'next/link';
import { BUSINESS } from '@/lib/constants';

export function SimpleFooter() {
  return (
    <footer className="pb-32 md:pb-0 pt-stack-lg border-t border-outline-variant text-center px-gutter">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-stack-md text-on-surface-variant text-label-sm">
        <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        <div className="flex gap-gutter">
          <Link href="#" className="hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            Terms of Service
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            Career
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function FullFooter() {
  return (
    <footer className="bg-surface-container py-stack-lg border-t border-outline-variant mt-section-padding-desktop hidden md:block">
      <div className="max-w-[1280px] mx-auto px-gutter grid grid-cols-4 gap-gutter">
        <div className="col-span-2">
          <h3 className="text-display-lg-mobile text-primary font-bold mb-4">
            {BUSINESS.name}
          </h3>
          <p className="text-on-surface-variant max-w-sm">
            Premium Printing & Stationery provider based in the heart of the city. We
            blend traditional craftsmanship with modern technology.
          </p>
        </div>
        <div>
          <h4 className="text-label-md text-on-surface mb-4">Links</h4>
          <ul className="space-y-2">
            <li>
              <Link
                href="/services"
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                Catalog
              </Link>
            </li>
            <li>
              <Link
                href="/prices"
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                Price List
              </Link>
            </li>
            <li>
              <Link
                href="/shop"
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                AICE Store
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-label-md text-on-surface mb-4">Social</h4>
          <ul className="flex gap-4">
            <li className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container cursor-pointer hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined">brand_family</span>
            </li>
            <li className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container cursor-pointer hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined">mail</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-gutter mt-stack-lg pt-stack-md border-t border-outline-variant/30 text-center text-on-surface-variant text-xs">
        © {new Date().getFullYear()} {BUSINESS.name} Printing. All rights reserved.
        Precision in every pixel.
      </div>
    </footer>
  );
}

export function PriceFooter() {
  return (
    <footer className="bg-surface-container-high py-stack-lg border-t border-outline-variant mt-section-padding-mobile mb-20 md:mb-0">
      <div className="max-w-[1280px] mx-auto px-gutter text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-stack-lg">
        <div>
          <p className="text-display-lg-mobile text-primary font-bold mb-base">
            {BUSINESS.name}
          </p>
          <p className="text-body-md text-on-surface-variant">
            Premium Printing & Stationery Solutions
          </p>
        </div>
        <div className="flex gap-stack-lg">
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: BUSINESS.name,
                  text: BUSINESS.tagline,
                  url: 'https://ssbarokah.biz.id',
                }).catch(console.error);
              } else {
                navigator.clipboard.writeText('https://ssbarokah.biz.id');
                alert('Tautan disalin ke clipboard!');
              }
            }}
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            aria-label="Share"
          >
            <span className="material-symbols-outlined">share</span>
          </button>
          <a
            href={BUSINESS.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-primary transition-colors"
            aria-label="Location"
          >
            <span className="material-symbols-outlined">location_on</span>
          </a>
          <a
            href={`tel:${BUSINESS.phoneClean}`}
            className="text-on-surface-variant hover:text-primary transition-colors"
            aria-label="Call"
          >
            <span className="material-symbols-outlined">call</span>
          </a>
        </div>
        <p className="text-label-sm text-on-surface-variant">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
