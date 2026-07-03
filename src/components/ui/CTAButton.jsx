import Link from 'next/link';

export default function CTAButton({
  children,
  variant = 'primary',
  href,
  onClick,
  icon,
  className = '',
  external = false,
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 active:scale-95';

  const variants = {
    primary:
      'bg-primary text-on-primary px-8 py-4 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02]',
    secondary:
      'border-2 border-primary text-primary px-8 py-4 hover:bg-primary/5 hover:scale-[1.02]',
    ghost:
      'text-primary px-4 py-2 hover:bg-primary/5',
    whatsapp:
      'bg-[#25D366] text-white px-8 py-4 shadow-lg hover:shadow-xl hover:scale-[1.02]',
  };

  const classes = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    const linkProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {};

    return (
      <Link href={href} className={classes} {...linkProps}>
        {icon && <span className="material-symbols-outlined">{icon}</span>}
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {icon && <span className="material-symbols-outlined">{icon}</span>}
      {children}
    </button>
  );
}
