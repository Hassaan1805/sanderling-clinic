import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { ImageAsset } from "@/config/types";

/**
 * Per-page metadata: title (run through the template in layout.tsx),
 * description, canonical URL, Open Graph and Twitter card.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = siteConfig.seo.ogImage,
}: {
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/services/teeth-whitening". */
  path: string;
  image?: ImageAsset;
}): Metadata {
  const ogImage = { url: image.src, width: image.width, height: image.height, alt: image.alt };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.clinic.name,
      locale: siteConfig.seo.locale,
      url: path,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.src],
    },
  };
}
