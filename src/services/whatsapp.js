import { BUSINESS } from '@/lib/constants';

/**
 * Generate a WhatsApp message URL with encoded message.
 */
export function generateWhatsAppUrl(message) {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS.phoneClean}?text=${encodedMessage}`;
}

/**
 * Generate a structured order message for WhatsApp.
 */
export function generateOrderMessage({ name, service, quantity, notes }) {
  const lines = [
    `Halo SS Barokah!`,
    ``,
    `Saya ingin memesan:`,
    `- Layanan: ${service}`,
    `- Jumlah: ${quantity}`,
  ];

  if (name) lines.splice(1, 0, `Nama: ${name}`);
  if (notes) lines.push(`Catatan: ${notes}`);

  lines.push(``, `Mohon informasi estimasi harga dan waktu pengerjaannya. Terima kasih!`);

  return lines.join('\n');
}

/**
 * Generate a price estimation inquiry message.
 */
export function generateEstimationMessage({ service, quantity, total }) {
  return [
    `Halo SS Barokah!`,
    ``,
    `Saya ingin konfirmasi estimasi harga:`,
    `- Layanan: ${service}`,
    `- Jumlah: ${quantity}`,
    `- Estimasi Total: Rp ${total.toLocaleString('id-ID')}`,
    ``,
    `Apakah harga tersebut sudah benar? Terima kasih!`,
  ].join('\n');
}
