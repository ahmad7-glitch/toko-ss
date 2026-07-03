import UploadBanner from '@/features/services/UploadBanner';
import ServiceCatalog from '@/features/services/ServiceCatalog';
import { SimpleFooter } from '@/components/layout/Footer';

export const metadata = {
  title: 'Layanan Lengkap',
  description:
    'Katalog layanan lengkap SS Barokah: fotokopi, cetak dokumen, jilid, laminating, PPOB, dan top up pulsa.',
};

export default function ServicesPage() {
  return (
    <>
      <UploadBanner />
      <ServiceCatalog />
      <SimpleFooter />
    </>
  );
}
