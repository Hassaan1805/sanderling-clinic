import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ContainerSize = "default" | "narrow" | "wide";

const sizes: Record<ContainerSize, string> = {
  default: "max-w-content",
  narrow: "max-w-narrow",
  wide: "max-w-wide",
};

/** Centered page width with responsive side padding (20 / 32 / 48px). */
export function Container({
  size = "default",
  className,
  ...props
}: ComponentProps<"div"> & { size?: ContainerSize }) {
  return (
    <div
      className={cn("mx-auto w-full px-5 sm:px-8 lg:px-12", sizes[size], className)}
      {...props}
    />
  );
}
