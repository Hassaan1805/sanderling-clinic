import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const { clinic, seo, theme, locale } = siteConfig;

/** /manifest.webmanifest: name and colors when the site is saved to a home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: clinic.name,
    short_name: clinic.shortName,
    description: seo.description,
    lang: locale,
    start_url: "/",
    display: "browser",
    background_color: theme.colors.background,
    theme_color: theme.colors.background,
    icons: [{ src: "/apple-icon", sizes: "180x180", type: "image/png" }],
  };
}
