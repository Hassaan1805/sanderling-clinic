import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const { clinic } = siteConfig;

/** Text logo by default; uses clinic.logo.image when one is set in config. */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  const { logo } = clinic;

  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("inline-flex shrink-0 flex-col justify-center leading-none", className)}
    >
      {logo.image ? (
        <Image
          src={logo.image.src}
          alt={clinic.name}
          width={logo.image.width}
          height={logo.image.height}
          preload
          className="h-9 w-auto"
        />
      ) : (
        <>
          <span
            className="font-heading text-[1.5rem] tracking-[-0.02em]"
            style={{ fontVariationSettings: '"SOFT" 50' }}
          >
            {logo.text}
          </span>
          {logo.subtext ? (
            <span className="mt-1 text-[0.625rem] font-semibold tracking-[0.18em] text-muted uppercase">
              {logo.subtext}
            </span>
          ) : null}
        </>
      )}
    </Link>
  );
}
