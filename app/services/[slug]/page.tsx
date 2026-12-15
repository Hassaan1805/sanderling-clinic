import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FaqSection } from "@/components/home/faq-section";
import { FinalCta } from "@/components/home/final-cta";
import { Container } from "@/components/layout/container";
import { Eyebrow, SectionHeading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { BrandIcon } from "@/components/shared/brand-icons";
import { JsonLd } from "@/components/shared/json-ld";
import { Reveal } from "@/components/shared/reveal";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { whatsappHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, medicalProcedureSchema } from "@/lib/structured-data";
import { fillTemplate } from "@/lib/utils";

const { services, servicesPage, ui } = siteConfig;
const { labels } = servicesPage;

type Props = { params: Promise<{ slug: string }> };

/** Only slugs from config exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

function findService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.metaDescription ?? service.shortDescription,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const index = services.indexOf(service);
  const related = [1, 2, 3].map((step) => services[(index + step) % services.length]);
  const bookHref = `/contact?service=${service.slug}#book`;
  const facts = [
    { label: labels.duration, value: service.duration },
    { label: labels.recovery, value: service.recovery },
    ...(service.priceFrom
      ? [
          {
            label: labels.priceFrom,
            value: `${formatPrice(service.priceFrom)}${service.priceNote ? ` · ${service.priceNote}` : ""}`,
          },
        ]
      : []),
  ];

  return (
    <>
      {/* Hero: copy and facts left, portrait image right */}
      <section className="pt-8 pb-[72px] sm:pt-12 lg:pt-16 lg:pb-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <nav aria-label={ui.a11y.breadcrumb}>
              <ol className="flex items-center gap-1.5 text-small text-muted">
                <li>
                  <Link href="/services" className="link-underline">
                    {servicesPage.hero.eyebrow}
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li aria-current="page" className="text-foreground">
                  {service.title}
                </li>
              </ol>
            </nav>
            <h1 className="mt-8 max-w-[16ch] text-h1 font-normal">{service.title}</h1>
            <p className="mt-6 max-w-[56ch] text-body-lg text-muted">
              {service.longDescription[0]}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={bookHref} size="lg">
                {labels.bookThis}
                <ButtonArrow />
              </ButtonLink>
              <ButtonLink
                href={whatsappHref(
                  fillTemplate(labels.whatsappMessage, { service: service.title }),
                )}
                variant="secondary"
                size="lg"
                icon={<BrandIcon name="whatsapp" />}
              >
                {ui.ctas.whatsapp}
              </ButtonLink>
            </div>

            <dl className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-background p-5">
                  <dt className="text-eyebrow font-semibold text-muted uppercase">{fact.label}</dt>
                  <dd className="tabular mt-2 text-small font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
            {service.priceFrom ? (
              <p className="mt-4 max-w-[60ch] text-small text-muted">{labels.priceDisclaimer}</p>
            ) : null}
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-surface-sunk lg:col-span-5 lg:aspect-auto">
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
              style={{ objectPosition: service.image.focus }}
            />
          </div>
        </Container>
      </section>

      {/* Overview: who it's for + what to expect */}
      <Section tone="sunk" aria-labelledby="overview-title">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Eyebrow>{service.title}</Eyebrow>
            <h2 id="overview-title" className="mt-4 text-h2 font-[450]">
              {labels.whoItsFor}
            </h2>
            {service.longDescription.slice(1).map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-[56ch] text-muted">
                {paragraph}
              </p>
            ))}
            <ul className="mt-8 space-y-3 border-t border-border pt-6">
              {service.whoItsFor.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="font-sans text-eyebrow font-semibold text-primary uppercase">
              {labels.benefits}
            </h3>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3 border-t border-border py-5">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Procedure steps */}
      <Section aria-labelledby="procedure-title">
        <Container>
          <SectionHeading id="procedure-title" eyebrow={service.title} title={labels.procedure} />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {service.procedure.map((step, stepIndex) => (
              <li key={step.title} className="border-t border-border pt-6">
                <Reveal index={stepIndex}>
                  <span
                    aria-hidden="true"
                    className="tabular font-heading text-[2.5rem] leading-none text-primary"
                  >
                    {String(stepIndex + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-sans text-h4 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-muted">{step.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <FaqSection
        tone="sunk"
        faqs={service.faqs}
        eyebrow={service.title}
        title={labels.faqs}
        intro={siteConfig.home.faq.intro}
      />

      {/* Related treatments */}
      <Section spacing="compact" aria-labelledby="related-title">
        <Container>
          <h2 id="related-title" className="text-h3 font-medium">
            {labels.related}
          </h2>
          <ul className="mt-8 grid border-t border-border md:grid-cols-3">
            {related.map((item) => (
              <li
                key={item.slug}
                className="border-b border-border md:border-b-0 md:not-first:border-l md:not-first:pl-8 md:not-last:pr-8"
              >
                <Link
                  href={`/services/${item.slug}`}
                  className="group flex items-start justify-between gap-4 py-6"
                >
                  <span>
                    <span className="block font-heading text-[1.25rem] leading-tight transition-colors group-hover:text-primary">
                      {item.title}
                    </span>
                    <span className="mt-2 block text-small text-muted">
                      {item.shortDescription}
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <FinalCta />

      <JsonLd data={medicalProcedureSchema(service)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: siteConfig.clinic.shortName, path: "/" },
          { name: servicesPage.hero.eyebrow, path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
    </>
  );
}
