'use client';

import Link from 'next/link';
import ScrollReveal from '@/components/motion/ScrollReveal';

export default function SectionTitle({
  label,
  title,
  linkText,
  linkHref,
  className = '',
  align = 'left',
}) {
  return (
    <ScrollReveal className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      {label && (
        <p className="text-primary font-label-md tracking-widest uppercase mb-stack-sm">
          {label}
        </p>
      )}
      <h2 className="text-headline-xl md:text-display-lg-mobile font-bold text-on-surface mb-stack-md">
        {title}
      </h2>
      {linkText && linkHref && (
        <Link
          href={linkHref}
          className="inline-flex items-center gap-2 text-primary text-label-md hover:gap-3 transition-all duration-200"
        >
          {linkText}
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      )}
    </ScrollReveal>
  );
}
