import { Clock, MapPin, Phone, Siren } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BookingForm } from "@/components/booking/booking-form";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { BrandIcon } from "@/components/shared/brand-icons";
import { MapEmbed } from "@/components/shared/map-embed";
import { OpeningHours } from "@/components/shared/opening-hours";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { phoneHref, whatsappHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

const { booking, contact, hoursNote } = siteConfig;
const { sidebar } = booking;

export const metadata = pageMetadata({
  title: booking.meta.title,
  description: booking.meta.description,
  path: "/contact",
});

function SidebarHeading({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 font-sans text-eyebrow font-semibold text-muted uppercase [&_svg]:size-4 [&_svg]:text-primary">
      {icon}
      {children}
    </h2>
  );
}

export default function ContactPage() {
  const { address } = contact;

  return (
    <>
      <PageHero
        eyebrow={booking.hero.eyebrow}
        title={booking.hero.title}
        intro={booking.hero.intro}
      />

      <section aria-label={booking.meta.title} className="pb-[72px] lg:pb-32">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div id="book" className="scroll-mt-28 lg:col-span-7">
            <Card className="p-6 sm:p-8 md:p-10">
              <BookingForm />
            </Card>
          </div>

          <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
            <div className="flex items-start gap-3 rounded-md bg-accent-soft p-5 text-accent-hover">
              <Siren aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              <p className="text-small font-medium">
                {sidebar.emergencyNote}{" "}
                <a
                  href={phoneHref}
                  className="link-underline tabular whitespace-nowrap underline-offset-2"
                >
                  {contact.phone.display}
                </a>
              </p>
            </div>

            <div>
              <SidebarHeading icon={<Phone aria-hidden="true" />}>
                {sidebar.callTitle}
              </SidebarHeading>
              <a
                href={phoneHref}
                className="link-underline tabular mt-3 inline-block font-heading text-h3"
              >
                {contact.phone.display}
              </a>
            </div>

            <div>
              <SidebarHeading icon={<BrandIcon name="whatsapp" />}>
                {sidebar.whatsappTitle}
              </SidebarHeading>
              <ButtonLink
                href={whatsappHref()}
                variant="secondary"
                className="mt-4"
                icon={<BrandIcon name="whatsapp" />}
              >
                {contact.whatsapp.display}
              </ButtonLink>
            </div>

            <div>
              <SidebarHeading icon={<Clock aria-hidden="true" />}>
                {sidebar.hoursTitle}
              </SidebarHeading>
              <OpeningHours className="mt-4 max-w-sm" />
              {hoursNote ? <p className="mt-4 text-small text-muted">{hoursNote}</p> : null}
            </div>

            <div>
              <SidebarHeading icon={<MapPin aria-hidden="true" />}>
                {sidebar.addressTitle}
              </SidebarHeading>
              <address className="mt-3 not-italic">
                {address.street}
                <br />
                {address.area}, {address.city}
              </address>
              <ButtonLink href={contact.mapLink} variant="ghost" className="mt-3 text-small">
                {sidebar.directions}
                <ButtonArrow />
              </ButtonLink>
            </div>
          </aside>

          <MapEmbed className="lg:col-span-12" />
        </Container>
      </section>
    </>
  );
}
