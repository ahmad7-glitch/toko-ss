'use client';

import Image from 'next/image';

export default function AiceProductCard({
  image,
  name,
  description,
  price,
  rating,
  badge,
  brand = 'AICE',
  stock = 'Tersedia',
}) {
  const isAvailable = stock === 'Tersedia';

  return (
    <div className="min-w-[280px] md:min-w-[320px] snap-start group cursor-pointer">
      <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-container-low mb-3">
        <Image
          src={image}
          alt={name}
          fill
          sizes="320px"
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {badge && (
          <span className="absolute top-3 left-3 bg-primary text-on-primary text-label-sm px-3 py-1 rounded-full">
            {badge}
          </span>
        )}
      </div>

      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <h3 className="text-label-md font-semibold truncate">{name}</h3>
          <div className="flex items-center gap-1 text-label-sm text-on-surface-variant">
            <span className="material-symbols-outlined filled text-primary text-sm">
              star
            </span>
            <span>{rating}</span>
            <span className="mx-1">·</span>
            <span>{brand}</span>
          </div>
        </div>
      </div>

      <p className="text-[13px] text-on-surface-variant mt-0.5">
        {isAvailable ? `Tersedia di Freezer Depan` : 'Stok Habis'}
      </p>

      <div className="flex justify-between items-center mt-1">
        <span className="text-primary font-bold">
          Rp {typeof price === 'number' ? price.toLocaleString('id-ID') : price}
        </span>
      </div>
    </div>
  );
}
