import ScrollReveal from '@/components/motion/ScrollReveal';
import PriceTable from '@/features/prices/PriceTable';
import AtkRecommendations from '@/features/prices/AtkRecommendations';
import EstimationCalculator from '@/features/prices/EstimationCalculator';
import { PriceFooter } from '@/components/layout/Footer';

export const metadata = {
  title: 'Daftar Harga',
  description:
    'Daftar harga transparan untuk layanan fotokopi, cetak, jilid, dan laminating di SS Barokah. Kalkulator estimasi biaya online.',
};

export default function PricesPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-gutter pt-8 pb-4">
        <div className="max-w-[1280px] mx-auto">
          <ScrollReveal>
            <h1 className="text-display-lg-mobile md:text-display-lg font-bold text-on-surface mb-3">
              Daftar Harga
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-xl">
              Transparansi harga untuk kualitas premium. Temukan estimasi biaya untuk
              kebutuhan dokumen dan stationery Anda.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Content Grid */}
      <section className="px-gutter py-8">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <PriceTable />
            <AtkRecommendations />
          </div>
          <div className="lg:col-span-4">
            <EstimationCalculator />
          </div>
        </div>
      </section>

      {/* Info Note */}
      <section className="px-gutter pb-8">
        <div className="max-w-[1280px] mx-auto">
          <ScrollReveal>
            <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-0.5">
                  info
                </span>
                <div>
                  <h4 className="text-label-md font-semibold text-on-surface mb-2">
                    Informasi Tambahan
                  </h4>
                  <ul className="space-y-1 text-body-md text-on-surface-variant">
                    <li>• Harga dapat berubah sewaktu-waktu.</li>
                    <li>
                      • Grosir ({'>'} 500 lbr) dapat harga khusus.
                    </li>
                    <li>• Melayani pengiriman untuk area terdekat.</li>
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <PriceFooter />
    </>
  );
}
