"use client";

import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  analyticsDomain,
  analyticsEnabled,
  analyticsScriptSrc,
  readConsent,
  subscribeToConsent,
  writeConsent,
  type Consent,
} from "@/lib/analytics";
import { bookingHref } from "@/lib/links";
import { cn } from "@/lib/utils";

const { cookieNotice } = siteConfig.legal;

/** "pending" on the server and during hydration, so nothing flashes before we know. */
function useConsent(): Consent | "pending" {
  return useSyncExternalStore(subscribeToConsent, readConsent, () => "pending");
}

/**
 * Analytics script + cookie notice. Renders nothing at all unless
 * NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set. The script loads only after "Accept".
 */
export function Analytics() {
  const consent = useConsent();
  const pathname = usePathname();

  if (!analyticsEnabled) return null;

  // The mobile action bar is hidden on the booking page; elsewhere the notice sits above it.
  const aboveActionBar = !pathname.startsWith(bookingHref.split("#")[0]);

  return (
    <>
      {consent === "granted" ? (
        <Script defer data-domain={analyticsDomain} src={analyticsScriptSrc} />
      ) : null}

      {consent === "unset" ? (
        <section
          aria-label={cookieNotice.label}
          className={cn(
            "fixed inset-x-3 z-50 rounded-md border border-border bg-surface p-4 shadow-float sm:p-5",
            // Desktop: bottom right, above the floating WhatsApp button, so it covers
            // part of the hero photo rather than the headline, CTAs or stats.
            "md:inset-x-auto md:right-8 md:bottom-28 md:w-[360px] md:p-4",
            aboveActionBar
              ? "bottom-[calc(5.25rem+env(safe-area-inset-bottom))]"
              : "bottom-[calc(0.75rem+env(safe-area-inset-bottom))]",
          )}
        >
          <p className="text-small">
            {cookieNotice.message}{" "}
            <Link href="/privacy" className="link-underline text-primary">
              {cookieNotice.privacyLink}
            </Link>
          </p>
          {/* Equal weight on purpose: declining is as easy as accepting. */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button size="sm" variant="secondary" onClick={() => writeConsent("denied")}>
              {cookieNotice.decline}
            </Button>
            <Button size="sm" variant="secondary" onClick={() => writeConsent("granted")}>
              {cookieNotice.accept}
            </Button>
          </div>
        </section>
      ) : null}
    </>
  );
}

/** Footer link that reopens the notice. Only rendered when analytics is on. */
export function CookiePreferencesButton({ className }: { className?: string }) {
  if (!analyticsEnabled) return null;

  return (
    <button type="button" className={className} onClick={() => writeConsent("unset")}>
      {cookieNotice.manage}
    </button>
  );
}
