import { Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn, fillTemplate } from "@/lib/utils";

/** Five stars with a text equivalent for screen readers ("5 out of 5 stars"). */
export function StarRating({ rating, className }: { rating: number; className?: string }) {
  const label = fillTemplate(siteConfig.ui.a11y.rating, { rating });

  return (
    <span role="img" aria-label={label} className={cn("inline-flex gap-0.5", className)}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          strokeWidth={1.5}
          className={cn(
            "size-4",
            index < Math.round(rating) ? "fill-current text-primary" : "text-border-strong",
          )}
        />
      ))}
    </span>
  );
}
