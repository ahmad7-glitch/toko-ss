import './globals.css';
import { generateLocalBusinessSchema } from '@/lib/seo';
import ClientShell from '@/components/layout/ClientShell';

export const metadata = {
  title: {
    default: 'SS Barokah — Premium Printing & Stationery',
    template: '%s | SS Barokah',
  },
  description:
    'Layanan profesional untuk dokumen, desain, hingga kebutuhan ATK harian Anda dengan kualitas premium dan kecepatan kilat. Fotokopi, cetak, jilid, laminating.',
  keywords: [
    'printing',
    'fotokopi',
    'cetak',
    'jilid',
    'laminating',
    'ATK',
    'stationery',
    'AICE',
    'Jakarta',
    'SS Barokah',
  ],
  metadataBase: new URL('https://ssbarokah.biz.id'),
  openGraph: {
    title: 'SS Barokah — Premium Printing & Stationery',
    description:
      'Semua kebutuhan fotokopi & percetakan dalam satu tempat. Kualitas premium, harga transparan.',
    url: 'https://ssbarokah.biz.id',
    siteName: 'SS Barokah',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SS Barokah — Premium Printing & Stationery',
    description:
      'Semua kebutuhan fotokopi & percetakan dalam satu tempat. Kualitas premium, harga transparan.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

export const viewport = {
  themeColor: '#005c55',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const jsonLd = generateLocalBusinessSchema();

  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-on-surface">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
