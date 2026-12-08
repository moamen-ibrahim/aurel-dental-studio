import { clinicConfig } from '../config/clinic.js';

// International digits only, no leading 0 (a leading 0 means a local number, which wa.me rejects).
const VALID_NUMBER = /^[1-9]\d{7,14}$/;

export const whatsappNumber = String(clinicConfig.whatsappNumber ?? '').replace(/\D/g, '');
export const isWhatsAppConfigured = VALID_NUMBER.test(whatsappNumber);

if (!isWhatsAppConfigured && import.meta.env?.DEV) {
  console.warn(
    'clinicConfig.whatsappNumber must be digits only in international format (for example 201018849526).',
  );
}

// Builds https://wa.me/<number> with an optional, correctly encoded prefilled message.
export function whatsappUrl(message = '') {
  if (!isWhatsAppConfigured) return null;
  const base = `https://wa.me/${whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const greetingMessage = () =>
  `Hello ${clinicConfig.brandName}, I would like to ask about your dental services.`;

// "+20 10 1884 9526" for Egyptian mobiles, "+<digits>" for anything else.
export function displayNumber() {
  if (!isWhatsAppConfigured) return '';
  if (/^20\d{10}$/.test(whatsappNumber)) {
    return `+20 ${whatsappNumber.slice(2, 4)} ${whatsappNumber.slice(4, 8)} ${whatsappNumber.slice(8)}`;
  }
  return `+${whatsappNumber}`;
}
