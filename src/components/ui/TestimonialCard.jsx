import Image from 'next/image';

export default function TestimonialCard({ name, role, avatar, rating = 5, quote }) {
  return (
    <div className="bg-surface-container-low p-gutter rounded-xl border border-outline-variant">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-high flex-shrink-0">
          {avatar ? (
            <Image
              src={avatar}
              alt={name}
              width={48}
              height={48}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-primary font-bold text-lg">
              {name.charAt(0)}
            </div>
          )}
        </div>
        <div>
          <p className="text-label-md font-semibold text-on-surface">{name}</p>
          <p className="text-xs text-on-surface-variant">{role}</p>
        </div>
      </div>

      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`material-symbols-outlined filled text-sm ${
              i < rating ? 'text-primary' : 'text-outline-variant'
            }`}
          >
            star
          </span>
        ))}
      </div>

      <p className="text-body-md text-on-surface-variant italic">
        &ldquo;{quote}&rdquo;
      </p>
    </div>
  );
}
