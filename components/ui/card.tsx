import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Hairline-bordered surface. No shadow (see DESIGN.md §5).
 * `interactive` adds the hover border for cards that are a single link.
 * `flush` removes padding, e.g. for a card that starts with an edge-to-edge image.
 */
export function Card({
  interactive = false,
  flush = false,
  className,
  ...props
}: ComponentProps<"div"> & { interactive?: boolean; flush?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-md border border-border bg-surface",
        !flush && "p-6 md:p-8",
        interactive && "transition-colors duration-150 ease-out-quint hover:border-foreground/25",
        className,
      )}
      {...props}
    />
  );
}
