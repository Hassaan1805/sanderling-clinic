"use client";

import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const { home, gallery, ui } = siteConfig;

/**
 * Before/after comparison. The control is a native range input stretched
 * over the image (invisible), so mouse, touch, keyboard (arrows, Home/End,
 * Page Up/Down) and screen readers all work without custom key handling.
 * The page should not render this section when config.gallery is empty.
 */
export function BeforeAfter() {
  const [caseIndex, setCaseIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const item = gallery[caseIndex];
  const { a11y } = ui;

  function selectCase(index: number) {
    setCaseIndex(index);
    setPosition(50);
  }

  return (
    <Section aria-labelledby="gallery-title">
      <Container>
        <SectionHeading
          id="gallery-title"
          layout="split"
          eyebrow={home.gallery.eyebrow}
          title={home.gallery.title}
          intro={home.gallery.intro}
        />

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12">
          <figure className="lg:col-span-8">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-md bg-surface-sunk select-none">
              <Image
                src={item.after.src}
                alt={item.after.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
                style={{ objectPosition: item.after.focus }}
              />
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <Image
                  src={item.before.src}
                  alt={item.before.alt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: item.before.focus }}
                />
              </div>

              <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-[0.75rem] font-medium">
                {a11y.before}
              </span>
              <span className="absolute top-4 right-4 rounded-full bg-background/90 px-3 py-1 text-[0.75rem] font-medium">
                {a11y.after}
              </span>
              {item.illustrative ? (
                <Badge variant="accent" className="absolute bottom-4 left-4">
                  {a11y.illustrative}
                </Badge>
              ) : null}

              {/* Divider and handle (visual only) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-background"
                style={{ left: `${position}%` }}
              >
                <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-background text-foreground shadow-float group-has-[input:focus-visible]:outline-2 group-has-[input:focus-visible]:outline-offset-2 group-has-[input:focus-visible]:outline-primary">
                  <ChevronsLeftRight className="size-5" />
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={position}
                onChange={(event) => setPosition(Number(event.target.value))}
                aria-label={`${a11y.sliderLabel}: ${item.title}`}
                aria-valuetext={`${a11y.before} ${position}%, ${a11y.after} ${100 - position}%`}
                className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
              />
            </div>
          </figure>

          <div className="flex flex-col gap-8 lg:col-span-4">
            <div aria-live="polite">
              <p className="text-eyebrow font-semibold text-primary uppercase">{item.treatment}</p>
              <h3 className="mt-3 text-h3 font-medium">{item.title}</h3>
              <p className="mt-3 text-muted">{item.summary}</p>
            </div>

            {gallery.length > 1 ? (
              <ul className="grid gap-3">
                {gallery.map((galleryCase, index) => (
                  <li key={galleryCase.title}>
                    <button
                      type="button"
                      aria-pressed={index === caseIndex}
                      onClick={() => selectCase(index)}
                      className={cn(
                        "w-full rounded-md border bg-surface p-5 text-left transition-colors duration-150 hover:border-foreground/25",
                        index === caseIndex ? "border-primary" : "border-border",
                      )}
                    >
                      <span className="text-eyebrow font-semibold text-primary uppercase">
                        {galleryCase.treatment}
                      </span>
                      <span className="mt-2 block font-heading text-[1.25rem] leading-tight">
                        {galleryCase.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            <p className="border-t border-border pt-6 text-small text-muted lg:mt-auto">
              {home.gallery.disclaimer}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
