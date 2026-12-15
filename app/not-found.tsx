import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/heading";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { bookingHref } from "@/lib/links";

const { ui, services } = siteConfig;

export const metadata: Metadata = {
  title: ui.notFound.title,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="pt-14 pb-[72px] lg:pt-24 lg:pb-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <Eyebrow>{ui.notFound.eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-[14ch] text-h1 font-normal">{ui.notFound.title}</h1>
          <p className="mt-6 max-w-[44ch] text-body-lg text-muted">{ui.notFound.message}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/" variant="secondary" size="lg">
              {ui.notFound.home}
            </ButtonLink>
            <ButtonLink href={bookingHref} size="lg">
              {ui.ctas.book}
              <ButtonArrow />
            </ButtonLink>
          </div>
        </div>

        <nav aria-labelledby="not-found-services" className="lg:col-span-5 lg:col-start-8">
          <h2
            id="not-found-services"
            className="font-sans text-eyebrow font-semibold text-muted uppercase"
          >
            {ui.footer.services}
          </h2>
          <ul className="mt-4 border-t border-border">
            {services.map((service) => (
              <li key={service.slug} className="border-b border-border">
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="transition-colors group-hover:text-primary">
                    {service.title}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4 text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
