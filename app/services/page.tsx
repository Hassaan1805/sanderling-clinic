import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FinalCta } from "@/components/home/final-cta";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

const { services, servicesPage } = siteConfig;
const { labels } = servicesPage;

export const metadata = pageMetadata({
  title: servicesPage.meta.title,
  description: servicesPage.meta.description,
  path: "/services",
});

/** The site's one uniform card grid: every treatment, with time and starting price. */
export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesPage.hero.eyebrow}
        title={servicesPage.hero.title}
        intro={servicesPage.hero.intro}
      />

      <section aria-label={servicesPage.meta.title} className="pb-[72px] lg:pb-32">
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 lg:gap-8">
            {services.map((service, index) => (
              <li key={service.slug}>
                <Reveal index={index % 2} className="h-full">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface transition-colors duration-150 hover:border-foreground/25"
                  >
                    <div className="relative aspect-[3/2] overflow-hidden bg-surface-sunk">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        sizes="(min-width: 640px) 45vw, 100vw"
                        className="object-cover transition-transform duration-[600ms] ease-out-quint group-hover:scale-[1.03]"
                        style={{ objectPosition: service.image.focus }}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <Icon name={service.icon} className="size-6 text-primary" />
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-5 text-primary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                      <h2 className="mt-5 text-h3 font-medium">{service.title}</h2>
                      <p className="mt-3 flex-1 text-muted">{service.shortDescription}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        <Badge>
                          <Clock aria-hidden="true" />
                          {service.duration}
                        </Badge>
                        {service.priceFrom ? (
                          <Badge className="tabular">
                            {labels.priceFrom} {formatPrice(service.priceFrom)}
                          </Badge>
                        ) : null}
                      </div>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-[68ch] text-small text-muted">{labels.priceDisclaimer}</p>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
