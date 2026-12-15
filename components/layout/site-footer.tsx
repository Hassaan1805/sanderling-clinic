import Link from "next/link";
import { siteConfig } from "@/config/site";
import { CookiePreferencesButton } from "@/components/shared/analytics";
import { BrandIcon } from "@/components/shared/brand-icons";
import { Logo } from "@/components/shared/logo";
import { OpeningHours } from "@/components/shared/opening-hours";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { analyticsEnabled } from "@/lib/analytics";
import { bookingHref, emailHref, phoneHref, whatsappHref } from "@/lib/links";
import { fillTemplate } from "@/lib/utils";
import { Container } from "./container";
import { FooterMap } from "./footer-map";

const { clinic, contact, services, social, ui, legal, hoursNote } = siteConfig;

function FooterHeading({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-5 font-sans text-eyebrow font-semibold text-muted uppercase">
      {children}
    </h2>
  );
}

/*
 * Below lg, links get 12px vertical padding so each tap target is about 45px tall
 * (the underline stays under the text via bg-origin-content). Lists use -my-3 to
 * cancel the outer padding, so headings keep their spacing.
 */
const tapClasses = "link-underline inline-block bg-origin-content py-3 lg:py-0";
const linkClasses = `${tapClasses} text-small`;

export function SiteFooter() {
  const { address } = contact;

  return (
    <footer className="border-t border-border bg-surface-sunk">
      <Container className="pt-16 pb-10 md:pb-28 lg:pt-24">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4 lg:pr-8">
            <Logo />
            <p className="mt-5 max-w-[40ch] text-small text-muted">{clinic.description}</p>
            <ButtonLink href={bookingHref} size="sm" className="mt-7">
              {ui.ctas.book}
              <ButtonArrow />
            </ButtonLink>
            {social.length > 0 ? (
              <ul className="mt-8 flex gap-2" aria-label={ui.footer.followUs}>
                {social.map((item) => (
                  <li key={item.platform}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="inline-grid size-11 place-items-center rounded-full border border-border text-foreground transition-colors duration-150 hover:border-foreground/25 hover:text-primary"
                    >
                      <BrandIcon name={item.platform} className="size-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Explore */}
          <nav aria-labelledby="footer-explore" className="lg:col-span-2">
            <FooterHeading id="footer-explore">{ui.footer.quickLinks}</FooterHeading>
            <ul className="-my-3 lg:my-0 lg:space-y-3">
              {ui.nav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClasses}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={bookingHref} className={linkClasses}>
                  {ui.ctas.book}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Treatments */}
          <nav aria-labelledby="footer-services" className="lg:col-span-3">
            <FooterHeading id="footer-services">{ui.footer.services}</FooterHeading>
            <ul className="-my-3 lg:my-0 lg:space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={linkClasses}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit + hours */}
          <div className="space-y-10 lg:col-span-3">
            <div>
              <FooterHeading>{ui.footer.visit}</FooterHeading>
              <address className="text-small not-italic">
                {address.street}
                <br />
                {address.area}, {address.city}
                <br />
                {address.country}
              </address>
              <dl className="mt-2 -mb-3 grid grid-cols-[auto_1fr] items-baseline gap-x-4 text-small lg:mt-5 lg:mb-0 lg:gap-y-2">
                <dt className="text-muted">{ui.footer.phone}</dt>
                <dd>
                  <a href={phoneHref} className={`${linkClasses} tabular`}>
                    {contact.phone.display}
                  </a>
                </dd>
                <dt className="text-muted">{ui.footer.whatsapp}</dt>
                <dd>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClasses} tabular`}
                  >
                    {contact.whatsapp.display}
                  </a>
                </dd>
                <dt className="text-muted">{ui.footer.email}</dt>
                <dd className="min-w-0">
                  <a href={emailHref} className={`${linkClasses} break-all`}>
                    {contact.email}
                  </a>
                </dd>
              </dl>
            </div>
            <div>
              <FooterHeading>{ui.footer.hours}</FooterHeading>
              <OpeningHours />
              {hoursNote ? <p className="mt-4 text-small text-muted">{hoursNote}</p> : null}
            </div>
          </div>
        </div>

        <FooterMap />

        <div className="mt-12 flex flex-col gap-6 border-t border-border pt-8 text-small text-muted lg:flex-row lg:items-start lg:justify-between">
          <p className="max-w-[60ch]">{legal.disclaimer}</p>
          <div className="flex flex-col gap-3 lg:items-end">
            <ul className="-my-3 flex flex-wrap gap-x-6 lg:my-0 lg:gap-y-2">
              {ui.footer.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={tapClasses}>
                    {link.label}
                  </Link>
                </li>
              ))}
              {analyticsEnabled ? (
                <li>
                  <CookiePreferencesButton className={tapClasses} />
                </li>
              ) : null}
            </ul>
            <p>
              {fillTemplate(ui.footer.copyright, {
                year: new Date().getFullYear(),
                name: clinic.name,
              })}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
