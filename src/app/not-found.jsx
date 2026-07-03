import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-gutter text-center">
      <span className="material-symbols-outlined text-primary text-[80px] mb-6">
        search_off
      </span>
      <h1 className="text-display-lg-mobile font-bold text-on-surface mb-4">
        404
      </h1>
      <p className="text-body-lg text-on-surface-variant mb-8 max-w-md">
        Halaman yang Anda cari tidak ditemukan. Mungkin telah dipindahkan atau
        URL yang Anda masukkan salah.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95 duration-200"
      >
        <span className="material-symbols-outlined">home</span>
        Kembali ke Beranda
      </Link>
    </div>
  );
}
