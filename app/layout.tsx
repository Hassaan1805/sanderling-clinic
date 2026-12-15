import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { ActionDock } from "@/components/layout/action-dock";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Analytics } from "@/components/shared/analytics";
import { JsonLd } from "@/components/shared/json-ld";
import { MotionProvider } from "@/components/shared/motion-provider";
import { fraunces, instrumentSans } from "@/lib/fonts";
import { dentistSchema } from "@/lib/structured-data";
import { themeToCssVariables } from "@/lib/theme";
import "./globals.css";

const { clinic, seo, theme, ui } = siteConfig;

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: {
    default: seo.defaultTitle,
    template: seo.titleTemplate,
  },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: clinic.name,
  // No site-wide canonical: each page sets its own via pageMetadata(), and
  // pages without one (like the 404) should not claim to be the home page.
  openGraph: {
    type: "website",
    siteName: clinic.name,
    locale: seo.locale,
    title: seo.defaultTitle,
    description: seo.description,
    images: [
      {
        url: seo.ogImage.src,
        width: seo.ogImage.width,
        height: seo.ogImage.height,
        alt: seo.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.defaultTitle,
    description: seo.description,
    images: [seo.ogImage.src],
    ...(seo.twitterHandle ? { site: `@${seo.twitterHandle}` } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: theme.colors.background,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={siteConfig.locale}
      className={`${fraunces.variable} ${instrumentSans.variable}`}
      style={themeToCssVariables(theme.colors)}
    >
      <body>
        {/* If JavaScript is off, show scroll-reveal content instead of leaving it hidden. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>
          <a
            href="#main"
            className="sr-only z-50 rounded-full bg-primary px-5 py-3 text-small font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            {ui.a11y.skipToContent}
          </a>
          <Analytics />
          <SiteHeader />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
          <ActionDock />
        </MotionProvider>
        <JsonLd data={dentistSchema()} />
      </body>
    </html>
  );
}
