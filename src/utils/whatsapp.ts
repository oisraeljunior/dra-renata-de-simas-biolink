import { profileConfig } from '../data/profile';

/**
 * Gera link oficial do WhatsApp compatível com Android, iOS e navegador interno do Instagram.
 */
export function buildWhatsappUrl(
  message: string,
  phone: string = profileConfig.contact.whatsappNumber,
): string {
  const sanitizedPhone = phone.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${sanitizedPhone}?text=${encodedMessage}`;
}

/**
 * Abre o WhatsApp preservando compatibilidade com WebViews mobile (ex.: Instagram iOS/Android).
 */
export function openWhatsapp(
  message: string,
  phone: string = profileConfig.contact.whatsappNumber,
): string {
  const url = buildWhatsappUrl(message, phone);
  window.open(url, '_blank', 'noopener,noreferrer');
  return url;
}
