import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type SectionTone = "default" | "sunk" | "dark";
type SectionSpacing = "default" | "compact" | "flush";

const tones: Record<SectionTone, string> = {
  default: "bg-background",
  sunk: "bg-surface-sunk",
  dark: "bg-primary text-primary-foreground",
};

const spacings: Record<SectionSpacing, string> = {
  default: "py-[72px] lg:py-32",
  compact: "py-14 lg:py-[88px]",
  flush: "",
};

/**
 * Page section with the vertical rhythm from DESIGN.md §4.
 * `data-tone` lets children adapt colors (e.g. focus rings, eyebrows) on dark.
 */
export function Section({
  tone = "default",
  spacing = "default",
  className,
  ...props
}: ComponentProps<"section"> & { tone?: SectionTone; spacing?: SectionSpacing }) {
  return (
    <section
      data-tone={tone}
      className={cn(tones[tone], spacings[spacing], className)}
      {...props}
    />
  );
}
