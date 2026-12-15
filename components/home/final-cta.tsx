import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { BrandIcon } from "@/components/shared/brand-icons";
import { Emphasis } from "@/components/shared/emphasis";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { bookingHref, phoneHref, whatsappHref } from "@/lib/links";

const { home, ui, contact } = siteConfig;

/** Closing banner used at the bottom of most pages. */
export function FinalCta() {
  const { finalCta } = home;

  return (
    <Section tone="dark" aria-labelledby="final-cta-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <h2 id="final-cta-title" className="max-w-[16ch] text-h1 font-normal">
              <Emphasis text={finalCta.title} />
            </h2>
            <p className="mt-5 max-w-[46ch] text-body-lg text-primary-muted">{finalCta.subtitle}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <ButtonLink href={bookingHref} variant="inverse" size="lg">
              {ui.ctas.book}
              <ButtonArrow />
            </ButtonLink>
            <ButtonLink
              href={whatsappHref()}
              variant="outline-inverse"
              size="lg"
              icon={<BrandIcon name="whatsapp" />}
            >
              {ui.ctas.whatsapp}
            </ButtonLink>
          </div>
        </div>
        <p className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-primary-muted/30 pt-6 text-small text-primary-muted lg:mt-16">
          <Phone aria-hidden="true" className="size-4" />
          {finalCta.note}
          <a
            href={phoneHref}
            className="link-underline tabular font-medium text-primary-foreground"
          >
            {contact.phone.display}
          </a>
        </p>
      </Container>
    </Section>
  );
}
