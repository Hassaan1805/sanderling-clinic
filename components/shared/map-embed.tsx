"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Button, ButtonArrow, ButtonLink } from "@/components/ui/button";
import { cn, fillTemplate } from "@/lib/utils";

const { contact, clinic, ui } = siteConfig;

/**
 * Click-to-load Google Map. The iframe (≈500 KB and third-party cookies)
 * only loads when the visitor asks for it, which keeps Lighthouse scores high.
 */
export function MapEmbed({ className }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const { address } = contact;

  return (
    <div
      className={cn(
        "relative aspect-[4/3] overflow-hidden rounded-md border border-border bg-surface sm:aspect-[16/9] lg:aspect-[3/1]",
        className,
      )}
    >
      {loaded ? (
        <iframe
          src={contact.mapEmbedUrl}
          title={fillTemplate(ui.map.title, { name: clinic.name })}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div
          className="absolute inset-0 grid place-items-center p-6 text-center"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            backgroundPosition: "center",
          }}
        >
          <div className="max-w-sm rounded-md border border-border bg-surface px-6 py-6 sm:px-8">
            <MapPin aria-hidden="true" className="mx-auto size-6 text-primary" />
            <p className="mt-3 font-medium">{clinic.name}</p>
            <p className="text-small text-muted">
              {address.street}, {address.area}, {address.city}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <Button variant="secondary" size="sm" onClick={() => setLoaded(true)}>
                {ui.map.load}
              </Button>
              <ButtonLink
                href={contact.mapLink}
                variant="ghost"
                className="bg-origin-content py-3 text-small"
              >
                {ui.ctas.directions}
                <ButtonArrow />
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
