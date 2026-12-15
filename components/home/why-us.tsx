import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { bookingHref } from "@/lib/links";

const { home, whyChooseUs, ui } = siteConfig;

/** Asymmetric 5/7 split: tall image left, reasons as a two-column list right. */
export function WhyUs() {
  const { whyUs } = home;

  return (
    <Section aria-labelledby="why-title">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <figure className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface-sunk lg:sticky lg:top-28">
            <Image
              src={whyUs.image.src}
              alt={whyUs.image.alt}
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
              style={{ objectPosition: whyUs.image.focus }}
            />
          </div>
          {whyUs.imageCaption ? (
            <figcaption className="mt-3 text-small text-muted">{whyUs.imageCaption}</figcaption>
          ) : null}
        </figure>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
          <SectionHeading
            id="why-title"
            eyebrow={whyUs.eyebrow}
            title={whyUs.title}
            intro={whyUs.intro}
          />
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16">
            {whyChooseUs.map((feature, index) => (
              <li key={feature.title} className="border-t border-border pt-6">
                <Reveal index={index % 2}>
                  <Icon name={feature.icon} className="size-6 text-primary" />
                  <h3 className="mt-4 font-sans text-h4 font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-muted">{feature.description}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <ButtonLink href={bookingHref} variant="secondary" className="mt-12">
            {ui.ctas.book}
            <ButtonArrow />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
