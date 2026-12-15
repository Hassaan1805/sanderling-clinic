import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "neutral" | "accent" | "success";

const variants: Record<BadgeVariant, string> = {
  neutral: "bg-surface-sunk text-foreground",
  accent: "bg-accent-soft text-accent-hover",
  success: "bg-success/10 text-success",
};

/** Metadata label (treatment type, duration, specialty). Never a call to action. */
export function Badge({
  variant = "neutral",
  className,
  ...props
}: ComponentProps<"span"> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[0.75rem] font-medium whitespace-nowrap [&_svg]:size-3.5",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
