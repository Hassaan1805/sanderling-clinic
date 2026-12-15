"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { StarRating } from "@/components/shared/star-rating";
import { Badge } from "@/components/ui/badge";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { formatNumber } from "@/lib/format";
import { fillTemplate } from "@/lib/utils";

const { home, testimonials, stats, contact, ui } = siteConfig;

const arrowButton =
  "inline-grid size-11 place-items-center rounded-full border border-border-strong transition-colors duration-150 hover:bg-foreground/5 disabled:opacity-35 disabled:hover:bg-transparent";

/**
 * Carousel built on native horizontal scroll with snap points: swipe, trackpad,
 * keyboard (the track is focusable) and the prev/next buttons all move it.
 * Never autoplays.
 */
export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      setCanPrev(track.scrollLeft > 4);
      setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, []);

  function scrollBySlide(direction: 1 | -1) {
    const track = trackRef.current;
    const slide = track?.querySelector<HTMLElement>("[data-slide]");
    if (!track || !slide) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (slide.offsetWidth + gap),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <Section tone="sunk" aria-labelledby="testimonials-title" aria-roledescription="carousel">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="testimonials-title"
            eyebrow={home.testimonials.eyebrow}
            title={home.testimonials.title}
          />
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => scrollBySlide(-1)}
              disabled={!canPrev}
              aria-label={ui.a11y.previous}
              className={arrowButton}
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBySlide(1)}
              disabled={!canNext}
              aria-label={ui.a11y.next}
              className={arrowButton}
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-muted">
          <span className="tabular font-heading text-[1.5rem] text-foreground">
            {stats.rating.value.toFixed(1)}
          </span>
          <StarRating rating={stats.rating.value} />
          <span>
            {fillTemplate(stats.rating.label, { count: formatNumber(stats.rating.count) })}
          </span>
        </p>

        <div
          ref={trackRef}
          tabIndex={0}
          aria-label={home.testimonials.title}
          className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:gap-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
        >
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              data-slide
              role="group"
              aria-roledescription="slide"
              aria-label={fillTemplate(ui.a11y.slideLabel, {
                index: index + 1,
                total: testimonials.length,
              })}
              className="flex w-[86%] shrink-0 snap-start flex-col rounded-md border border-border bg-surface p-6 sm:w-[60%] md:p-8 lg:w-[calc((100%-3rem)/3)]"
            >
              <StarRating rating={testimonial.rating} />
              <blockquote className="mt-5 flex-1 font-heading text-[1.25rem] leading-[1.45] tracking-[-0.005em]">
                <p>&ldquo;{testimonial.text}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <span>
                  <span className="block font-medium">{testimonial.name}</span>
                  {testimonial.date ? (
                    <span className="text-small text-muted">{testimonial.date}</span>
                  ) : null}
                </span>
                <Badge>{testimonial.treatment}</Badge>
              </figcaption>
            </figure>
          ))}
        </div>

        {contact.googleBusinessUrl ? (
          <ButtonLink href={contact.googleBusinessUrl} variant="ghost" className="mt-10">
            {home.testimonials.cta}
            <ButtonArrow />
          </ButtonLink>
        ) : null}
      </Container>
    </Section>
  );
}
