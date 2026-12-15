"use client";

import { usePathname } from "next/navigation";
import { MapEmbed } from "@/components/shared/map-embed";
import { bookingHref } from "@/lib/links";

/** Footer map, skipped on the contact page (which shows its own map). */
export function FooterMap() {
  const pathname = usePathname();
  if (pathname.startsWith(bookingHref.split("#")[0])) return null;
  return <MapEmbed className="mt-16" />;
}
