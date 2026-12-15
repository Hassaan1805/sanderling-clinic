import { siteConfig } from "@/config/site";

const { contact } = siteConfig;

/** Click-to-call link for the clinic phone number. */
export const phoneHref = `tel:${contact.phone.e164}`;

export const emailHref = `mailto:${contact.email}`;

/** Where every "Book appointment" button points. */
export const bookingHref = "/contact#book";

/** wa.me link with an optional pre-filled message. */
export function whatsappHref(message: string = contact.whatsapp.defaultMessage) {
  return `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function isExternalHref(href: string) {
  return /^(https?:|tel:|mailto:)/.test(href);
}
