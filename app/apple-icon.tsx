import { monogramIcon } from "@/lib/monogram";

/** iOS home-screen icon. Square corners: iOS applies its own rounding. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return monogramIcon(size.width, { rounded: false });
}
