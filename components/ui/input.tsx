import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Shared look for text inputs, textareas and selects. 16px text stops iOS zooming. */
export const fieldClasses =
  "w-full rounded-sm border border-border-strong bg-surface px-4 text-base text-foreground placeholder:text-muted transition-colors duration-150 ease-out-quint focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary aria-invalid:border-error disabled:cursor-not-allowed disabled:opacity-60";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(fieldClasses, "h-12", className)} {...props} />;
}
