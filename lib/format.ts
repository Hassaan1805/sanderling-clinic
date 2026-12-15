import { siteConfig } from "@/config/site";

const { locale, currency } = siteConfig;

/** "12,000" in the site's locale. */
export function formatNumber(value: number) {
  return new Intl.NumberFormat(locale).format(value);
}

/** "AED 450", using the currency label from config. */
export function formatPrice(amount: number) {
  return `${currency.display} ${formatNumber(amount)}`;
}
