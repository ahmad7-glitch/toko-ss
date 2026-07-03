/**
 * Centralized business configuration for SS Barokah.
 * Single source of truth for contact information, business hours, and links.
 */

export const BUSINESS = {
  name: 'SS Barokah',
  tagline: 'Premium Printing & Stationery',
  description:
    'Layanan profesional untuk dokumen, desain, hingga kebutuhan ATK harian Anda dengan kualitas premium dan kecepatan kilat.',
  phone: '0896-2045-6196',
  phoneClean: '6289620456196',
  email: 'hello@ssbarokah.com',
  address: 'Jl. Melati Raya 2 Jl. Bekasi Kaum No.81, RT.001/RW.001, Bekasi Jaya, Kec. Bekasi Tim., Kota Bks, Jawa Barat 17112',
  mapUrl: 'https://maps.app.goo.gl/d5WLQMo1aZg3DuUY6',
  whatsappUrl: 'https://wa.me/6289620456196',
  rating: '5.0',
  reviewCount: '(2)',
  locationPlusCode: 'Q236+MV Bekasi Jaya, Kota Bks, Jawa Barat',
  social: {
    instagram: '#',
    linkedin: '#',
  },
};

export const BUSINESS_HOURS = [
  { day: 'Setiap Hari', hours: '07:30 - 21:30' },
];

export const BUSINESS_HOURS_EN = [
  { day: 'Everyday', hours: '07:30 - 21:30' },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Services', href: '/services', icon: 'print' },
  { label: 'Shop', href: '/shop', icon: 'icecream' },
  { label: 'Prices', href: '/prices', icon: 'payments' },
  { label: 'Gallery', href: '/gallery', icon: 'collections' },
  { label: 'Contact', href: '/contact', icon: 'contact_support' },
];

export const BOTTOM_NAV_ITEMS = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Services', href: '/services', icon: 'print' },
  { label: 'Shop', href: '/shop', icon: 'icecream' },
  { label: 'Prices', href: '/prices', icon: 'payments' },
  { label: 'Contact', href: '/contact', icon: 'contact_support' },
];

export const DRAWER_NAV_ITEMS = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Service Catalog', href: '/services', icon: 'print' },
  { label: 'AICE Store', href: '/shop', icon: 'storefront' },
  { label: 'Price Estimator', href: '/prices', icon: 'calculate' },
  { label: 'Gallery', href: '/gallery', icon: 'collections' },
  { label: 'Support', href: '/contact', icon: 'whatshot' },
];

export const UPLOAD_ACCEPTED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'image/png',
  'image/jpeg',
  'image/jpg',
];

export const UPLOAD_ACCEPTED_EXTENSIONS = '.pdf,.doc,.docx,.ppt,.pptx,.png,.jpg,.jpeg';
export const UPLOAD_MAX_SIZE_MB = 25;
