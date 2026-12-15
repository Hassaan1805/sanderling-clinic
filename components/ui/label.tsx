import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Field label. Pass `optionalText` to show "(optional)" in muted text. */
export function Label({
  optionalText,
  className,
  children,
  ...props
}: ComponentProps<"label"> & { optionalText?: string }) {
  return (
    <label className={cn("block text-small font-medium text-foreground", className)} {...props}>
      {children}
      {optionalText ? <span className="font-normal text-muted"> ({optionalText})</span> : null}
    </label>
  );
}
