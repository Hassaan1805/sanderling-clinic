import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/heading";
import { BrandIcon } from "@/components/shared/brand-icons";
import { Emphasis } from "@/components/shared/emphasis";
import { StarRating } from "@/components/shared/star-rating";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { formatNumber } from "@/lib/format";
import { bookingHref, whatsappHref } from "@/lib/links";
import { fillTemplate } from "@/lib/utils";

const { home, stats, ui } = siteConfig;

/**
 * Asymmetric hero: copy on 7 columns, image on 5, both inside the centered
 * content container so the hero lines up with the header on any screen width.
 * On mobile the order is copy → image (full-bleed) → trust strip.
 * No entrance animation: the H1 is the LCP element.
 */
export function Hero() {
  const { hero } = home;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <Container className="grid lg:min-h-[min(780px,calc(100svh-124px))] lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-x-8">
        <div className="flex flex-col justify-center pt-8 pb-10 sm:pt-12 lg:col-span-7 lg:pt-16 lg:pb-0">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="mt-5 max-w-[13ch] text-display font-normal">
            <Emphasis text={hero.title} />
          </h1>
          <p className="mt-6 max-w-[50ch] text-body-lg text-muted">{hero.subtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={bookingHref} size="lg">
              {ui.ctas.book}
              <ButtonArrow />
            </ButtonLink>
            <ButtonLink
              href={whatsappHref()}
              variant="secondary"
              size="lg"
              icon={<BrandIcon name="whatsapp" />}
            >
              {ui.ctas.whatsapp}
            </ButtonLink>
          </div>
          <p className="mt-5 text-small text-muted">{hero.reassurance}</p>
        </div>

        {/* Image: full-bleed on mobile, inside the container on desktop */}
        <div className="relative -mx-5 aspect-[4/3] sm:-mx-8 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:mx-0 lg:my-10 lg:aspect-auto">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            preload
            sizes="(min-width: 1536px) 600px, (min-width: 1024px) 38vw, 100vw"
            className="object-cover lg:rounded-md"
            style={{ objectPosition: hero.image.focus }}
          />
          {hero.imageCaption ? (
            <p className="absolute bottom-4 left-5 rounded-full bg-background/90 px-4 py-2 text-small backdrop-blur-sm sm:left-8 lg:bottom-6 lg:left-6">
              {hero.imageCaption}
            </p>
          ) : null}
        </div>

        {/* Trust strip */}
        <dl className="grid grid-cols-3 border-t border-border py-8 lg:col-span-7 lg:row-start-2 lg:mt-14 lg:mb-10 lg:py-0 lg:pt-7">
          <div className="flex flex-col-reverse justify-end gap-1 pr-3">
            <dt className="text-small text-muted">{stats.yearsOfCare.label}</dt>
            <dd className="tabular font-heading text-[1.75rem] leading-tight sm:text-h2">
              {stats.yearsOfCare.value}
            </dd>
          </div>
          <div className="flex flex-col-reverse justify-end gap-1 border-l border-border px-3 sm:px-6">
            <dt className="text-small text-muted">{stats.patientsTreated.label}</dt>
            <dd className="tabular font-heading text-[1.75rem] leading-tight sm:text-h2">
              {formatNumber(stats.patientsTreated.value)}
              {stats.patientsTreated.suffix}
            </dd>
          </div>
          <div className="flex flex-col-reverse justify-end gap-1 border-l border-border pl-3 sm:pl-6">
            <dt className="text-small text-muted">
              {fillTemplate(stats.rating.label, { count: formatNumber(stats.rating.count) })}
            </dt>
            <dd className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="tabular font-heading text-[1.75rem] leading-tight sm:text-h2">
                {stats.rating.value.toFixed(1)}
              </span>
              <StarRating rating={stats.rating.value} className="hidden sm:inline-flex" />
            </dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
