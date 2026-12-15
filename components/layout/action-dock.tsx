"use client";

import { usePathname } from "next/navigation";
import { CalendarCheck, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandIcon } from "@/components/shared/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { bookingHref, phoneHref, whatsappHref } from "@/lib/links";

const { ui } = siteConfig;

/**
 * Conversion shortcuts that follow the visitor:
 * - Mobile (< md): sticky bottom bar with Call / WhatsApp / Book.
 * - Desktop: floating WhatsApp button, bottom right.
 * On the booking page the bar is hidden: the form, its WhatsApp button and
 * the sidebar already offer every action, and nothing should cover the form.
 */
export function ActionDock() {
  const pathname = usePathname();
  const onBookingPage = pathname.startsWith(bookingHref.split("#")[0]);

  return (
    <>
      {!onBookingPage ? (
        <>
          {/* Keeps the footer from hiding under the bar. */}
          <div aria-hidden="true" className="h-[76px] md:hidden" />
          <nav
            aria-label={ui.a11y.quickActions}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-float backdrop-blur-md md:hidden"
          >
            <div className="grid grid-cols-3 gap-2">
              <ButtonLink
                href={phoneHref}
                variant="secondary"
                className="gap-1.5 px-2 text-[0.875rem]"
                icon={<Phone aria-hidden="true" />}
              >
                {ui.mobileBar.call}
              </ButtonLink>
              <ButtonLink
                href={whatsappHref()}
                variant="secondary"
                className="gap-1.5 px-2 text-[0.875rem]"
                icon={<BrandIcon name="whatsapp" />}
              >
                {ui.mobileBar.whatsapp}
              </ButtonLink>
              <ButtonLink
                href={bookingHref}
                className="gap-1.5 px-2 text-[0.875rem]"
                icon={<CalendarCheck aria-hidden="true" />}
              >
                {ui.mobileBar.book}
              </ButtonLink>
            </div>
          </nav>
        </>
      ) : null}

      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ui.a11y.floatingWhatsapp}
        className="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-40 size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-float transition-[background-color,transform] duration-150 ease-out-quint hover:-translate-y-0.5 hover:bg-primary/90 md:right-8 md:bottom-8 hidden md:grid"
      >
        <BrandIcon name="whatsapp" className="size-7" />
      </a>
    </>
  );
}
