"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useRef, useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { BrandIcon } from "@/components/shared/brand-icons";
import { Logo } from "@/components/shared/logo";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { bookingHref, phoneHref, whatsappHref } from "@/lib/links";
import { cn } from "@/lib/utils";
import { Container } from "./container";

const { ui, contact } = siteConfig;
const showDemoBanner = siteConfig.demo && Boolean(ui.demoBanner);

/* Scroll position as an external store: no effects, no hydration mismatch. */
function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getScrolled = () => window.scrollY > 24;
const getServerScrolled = () => false;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/**
 * Fixed header with a spacer below it, so compacting on scroll never shifts
 * page content (no layout shift). Mobile menu is a native modal <dialog>:
 * focus is trapped, Esc closes it, and the page behind is inert.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeToScroll, getScrolled, getServerScrolled);
  const menuRef = useRef<HTMLDialogElement>(null);

  const openMenu = () => menuRef.current?.showModal();
  const closeMenu = () => menuRef.current?.close();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        {showDemoBanner ? (
          <div
            className={cn(
              "grid transition-[grid-template-rows] duration-[250ms] ease-out-quint",
              scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]",
            )}
          >
            <div className="overflow-hidden">
              <p className="h-9 truncate bg-primary px-5 text-center text-[0.75rem] leading-9 text-primary-foreground">
                {ui.demoBanner}
              </p>
            </div>
          </div>
        ) : null}

        <div
          className={cn(
            "border-b transition-[background-color,border-color,box-shadow] duration-[250ms] ease-out-quint",
            scrolled
              ? "border-border bg-background/95 shadow-float backdrop-blur-md"
              : "border-transparent bg-background",
          )}
        >
          <Container
            className={cn(
              "flex h-16 items-center justify-between gap-6 transition-[height] duration-[250ms] ease-out-quint",
              scrolled ? "lg:h-[68px]" : "lg:h-[88px]",
            )}
          >
            <Logo />

            <nav aria-label={ui.a11y.mainNav} className="hidden lg:block">
              <ul className="flex items-center gap-9">
                {ui.nav.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(pathname, link.href) ? "page" : undefined}
                      className="link-underline py-1 text-[0.9375rem] font-medium"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2 sm:gap-5">
              <a
                href={phoneHref}
                className="link-underline tabular hidden items-center gap-2 text-small font-medium xl:inline-flex"
              >
                <Phone aria-hidden="true" className="size-4 text-primary" />
                {contact.phone.display}
              </a>
              <ButtonLink href={bookingHref} size="sm" className="hidden sm:inline-flex">
                {ui.ctas.book}
              </ButtonLink>
              <button
                type="button"
                onClick={openMenu}
                aria-label={ui.a11y.openMenu}
                aria-haspopup="dialog"
                className="-mr-2 inline-grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/5 lg:hidden"
              >
                <Menu aria-hidden="true" className="size-6" />
              </button>
            </div>
          </Container>
        </div>
      </header>

      {/* Reserves the header's starting height so content never jumps. */}
      <div
        aria-hidden="true"
        className={showDemoBanner ? "h-[100px] lg:h-[124px]" : "h-16 lg:h-[88px]"}
      />

      <dialog
        ref={menuRef}
        aria-label={ui.a11y.mainNav}
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col bg-background p-0 text-foreground open:flex lg:hidden"
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-5">
          <Logo onClick={closeMenu} />
          <button
            type="button"
            onClick={closeMenu}
            aria-label={ui.a11y.closeMenu}
            autoFocus
            className="-mr-2 inline-grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/5"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>

        <nav aria-label={ui.a11y.mainNav} className="px-5 pt-6">
          <ul>
            {ui.nav.map((link) => (
              <li key={link.href} className="border-b border-border">
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className="group flex items-center justify-between py-5 font-heading text-h2 aria-[current=page]:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto space-y-3 px-5 pt-8 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          {siteConfig.hoursNote ? (
            <p className="pb-2 text-small text-muted">{siteConfig.hoursNote}</p>
          ) : null}
          <ButtonLink href={bookingHref} size="lg" onClick={closeMenu} className="w-full">
            {ui.ctas.book}
            <ButtonArrow />
          </ButtonLink>
          <div className="grid grid-cols-2 gap-3">
            <ButtonLink
              href={whatsappHref()}
              variant="secondary"
              icon={<BrandIcon name="whatsapp" />}
            >
              {ui.mobileBar.whatsapp}
            </ButtonLink>
            <ButtonLink href={phoneHref} variant="secondary" icon={<Phone aria-hidden="true" />}>
              {ui.mobileBar.call}
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </>
  );
}
