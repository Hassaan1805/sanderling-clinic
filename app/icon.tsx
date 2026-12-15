import { monogramIcon } from "@/lib/monogram";

/** Browser tab icon, generated at build time from config (see lib/monogram.tsx). */
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  return monogramIcon(size.width, { rounded: true });
}
