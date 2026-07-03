'use client';

import { useState } from 'react';
import { generateWhatsAppUrl } from '@/services/whatsapp';

export default function SearchBar({ className = '' }) {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const message = `Halo SS Barokah!\n\nSaya ingin menanyakan informasi tentang layanan: *${query.trim()}*. Mohon panduannya.`;
    const url = generateWhatsAppUrl(message);
    window.open(url, '_blank');
  };

  return (
    <form onSubmit={handleSearch} className={`glass-card p-2 md:p-3 rounded-2xl shadow-xl flex items-center gap-2 ${className}`}>
      <span className="material-symbols-outlined text-on-surface-variant ml-2">
        search
      </span>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari layanan (Jilid, Print, ...)"
        className="flex-1 bg-transparent border-transparent border-none focus:border-transparent focus:ring-0 outline-none text-body-md text-on-surface placeholder:text-on-surface-variant/60 p-0 m-0"
      />
      <button 
        type="submit"
        className="bg-primary text-on-primary px-6 py-2 rounded-xl text-label-md hover:bg-primary/90 transition-colors active:scale-95 duration-200 flex items-center justify-center gap-1"
      >
        Cari
      </button>
    </form>
  );
}
