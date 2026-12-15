"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const { home, services, servicesPage } = siteConfig;

/**
 * Numbered index (01–08) with hairline rules instead of a card grid.
 * On desktop, a sticky image beside the list follows the hovered or focused row.
 */
export function ServicesIndex() {
  const [active, setActive] = useState(0);
  const activeService = services[active];

  return (
    <Section tone="sunk" aria-labelledby="services-title">
      <Container>
        <SectionHeading
          id="services-title"
          layout="split"
          eyebrow={home.services.eyebrow}
          title={home.services.title}
          intro={home.services.intro}
        />

        <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <ol className="border-t border-border lg:col-span-7">
            {services.map((service, index) => (
              <li key={service.slug} className="border-b border-border">
                <Link
                  href={`/services/${service.slug}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="group grid grid-cols-[2.25rem_1fr_auto] gap-x-3 py-6 sm:grid-cols-[3rem_1fr_auto] sm:gap-x-4 lg:py-7"
                >
                  <span className="tabular pt-1.5 text-small text-muted" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-h3 font-medium transition-colors duration-150 group-hover:text-primary">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-[52ch] text-muted">{service.shortDescription}</p>
                  </div>
                  <span className="flex flex-col items-end justify-between gap-3 pt-1.5">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 text-primary transition-transform duration-150 ease-out-quint group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    {service.priceFrom ? (
                      <span className="tabular hidden text-small whitespace-nowrap text-muted sm:block">
                        {servicesPage.labels.priceFrom} {formatPrice(service.priceFrom)}
                      </span>
                    ) : null}
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          {/* Decorative preview: the list above carries all the information. */}
          <div aria-hidden="true" className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-md bg-surface">
              {services.map((service, index) => (
                <Image
                  key={service.slug}
                  src={service.image.src}
                  alt=""
                  fill
                  sizes="36vw"
                  className={cn(
                    "object-cover transition-opacity duration-[600ms] ease-out-quint",
                    index === active ? "opacity-100" : "opacity-0",
                  )}
                  style={{ objectPosition: service.image.focus }}
                />
              ))}
              <p className="absolute bottom-5 left-5 rounded-full bg-background/90 px-4 py-2 text-small backdrop-blur-sm">
                {activeService.title}
              </p>
            </div>
          </div>
        </div>

        <ButtonLink href="/services" variant="ghost" className="mt-10">
          {home.services.cta}
          <ButtonArrow />
        </ButtonLink>
      </Container>
    </Section>
  );
}
