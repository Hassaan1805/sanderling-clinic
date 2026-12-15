import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

const { clinic, theme } = siteConfig;

/**
 * Fetch just the monogram glyphs of Fraunces (the heading font) from Google Fonts
 * as a TTF, which the icon renderer can read. Runs once at build time.
 * If the network is unavailable the icon falls back to the default sans font
 * instead of failing the build.
 */
async function loadHeadingFont(text: string): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@144,500&text=${encodeURIComponent(text)}`;
    const css = await fetch(cssUrl).then((response) => response.text());
    const fontUrl = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!fontUrl) return null;
    const response = await fetch(fontUrl);
    return response.ok ? await response.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/**
 * Square monogram icon built from config: clinic.logo.monogram in
 * primary-foreground on primary. Used by app/icon.tsx and app/apple-icon.tsx,
 * so a rebrand updates the favicon and home-screen icon automatically.
 * To use a designed icon instead, delete those two files and add
 * app/icon.png (512×512) and app/apple-icon.png (180×180).
 */
export async function monogramIcon(size: number, { rounded }: { rounded: boolean }) {
  const { monogram } = clinic.logo;
  const font = await loadHeadingFont(monogram);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: theme.colors.primary,
        color: theme.colors.primaryForeground,
        borderRadius: rounded ? Math.round(size * 0.22) : 0,
        fontFamily: font ? "Fraunces" : undefined,
        fontSize: Math.round(size * (monogram.length > 1 ? 0.5 : 0.7)),
        fontWeight: 500,
        letterSpacing: "-0.02em",
        lineHeight: 1,
        // Optical nudge: serif capitals sit slightly high in a square.
        paddingTop: Math.round(size * 0.04),
      }}
    >
      {monogram}
    </div>,
    {
      width: size,
      height: size,
      ...(font ? { fonts: [{ name: "Fraunces", data: font, weight: 500, style: "normal" }] } : {}),
    },
  );
}
