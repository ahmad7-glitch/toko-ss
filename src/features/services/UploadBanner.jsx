'use client';

import { motion } from 'framer-motion';
import { fadeInUp, EASE_PREMIUM } from '@/lib/motion';
import ScrollReveal from '@/components/motion/ScrollReveal';
import { generateWhatsAppUrl } from '@/services/whatsapp';

export default function UploadBanner() {
  const uploadMessage = 'Halo SS Barokah!\n\nSaya ingin mengirimkan dokumen/file untuk dicetak. Mohon dibantu untuk proses selanjutnya. Terima kasih!';
  const whatsappLink = generateWhatsAppUrl(uploadMessage);

  return (
    <section className="px-gutter pt-6 pb-2">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <div className="bg-primary-container rounded-2xl p-8 text-center">
            <h2 className="text-headline-lg md:text-headline-xl font-bold text-on-primary-container mb-2">
              Print Langsung Tanpa Antri
            </h2>
            <p className="text-body-md text-on-primary-container/80 mb-6 max-w-md mx-auto">
              Unggah dokumen Anda (PDF, DOCX, atau Gambar) sekarang. Pilih layanan
              dan ambil pesanan Anda saat sudah selesai.
            </p>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-surface-container-lowest text-primary px-8 py-4 rounded-xl border-2 border-dashed border-primary/30 hover:border-primary/60 transition-colors cursor-pointer group"
            >
              <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform">
                cloud_upload
              </span>
              <span className="font-semibold text-body-lg">Kirim via WhatsApp</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
