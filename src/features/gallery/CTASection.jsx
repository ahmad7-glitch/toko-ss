import ScrollReveal from '@/components/motion/ScrollReveal';
import CTAButton from '@/components/ui/CTAButton';
import { BUSINESS } from '@/lib/constants';

export default function CTASection() {
  return (
    <section className="px-gutter pb-section-padding-mobile">
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <div className="bg-primary rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
            {/* Dot pattern background */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            <div className="relative z-10">
              <h2 className="text-headline-xl md:text-display-lg-mobile font-bold text-on-primary mb-4">
                Siap Memulai Proyek Anda?
              </h2>
              <p className="text-on-primary/80 text-body-lg mb-8 max-w-lg mx-auto">
                Kunjungi workshop kami hari ini atau hubungi admin untuk estimasi
                harga cepat dan profesional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <CTAButton
                  variant="whatsapp"
                  href={BUSINESS.whatsappUrl}
                  external
                  icon="chat"
                >
                  WhatsApp Admin
                </CTAButton>
                <CTAButton
                  variant="secondary"
                  href="/prices"
                  className="border-white/70 text-white hover:bg-white/10"
                >
                  Lihat Pricelist
                </CTAButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
