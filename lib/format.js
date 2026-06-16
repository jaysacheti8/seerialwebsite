export const WHATSAPP_NUMBER = '919987504050';
export const INSTAGRAM_URL = 'https://www.instagram.com/seerial_apparel?igsh=YXhybjB5NGJpY2Qz';
export const CONTACT_EMAIL = 'twinsapparel0308@gmail.com';

export function formatINR(n) {
  const num = Number(n || 0);
  return '\u20B9' + num.toLocaleString('en-IN');
}

export function buildWhatsAppUrl(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text || '')}`;
}

export function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
