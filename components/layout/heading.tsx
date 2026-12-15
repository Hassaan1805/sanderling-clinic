import type { ReactNode } from "react";
import { Emphasis } from "@/components/shared/emphasis";
import { cn } from "@/lib/utils";

/** Small uppercase label above a heading. Switches color inside dark sections. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "text-eyebrow font-semibold text-primary uppercase in-data-[tone=dark]:text-primary-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}

type HeadingLevel = "h1" | "h2";

const titleSizes = {
  display: "text-display font-normal",
  h1: "text-h1 font-normal",
  h2: "text-h2 font-[450]",
} as const;

/**
 * Section header: eyebrow → title → optional intro.
 * - `layout="stacked"`: everything in one column (max 22ch title).
 * - `layout="split"`: on desktop, title left (7 cols) and intro right (5 cols),
 *   bottom-aligned. Use for editorial asymmetry.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  as: Tag = "h2",
  size,
  layout = "stacked",
  id,
  className,
  children,
}: {
  eyebrow?: string;
  /** Wrap one word in *asterisks* to italicize it. */
  title: string;
  intro?: string;
  as?: HeadingLevel;
  size?: keyof typeof titleSizes;
  layout?: "stacked" | "split";
  /** id for aria-labelledby on the parent section. */
  id?: string;
  className?: string;
  /** Optional action under the intro (e.g. a ghost link). */
  children?: ReactNode;
}) {
  const titleSize = size ?? (Tag === "h1" ? "h1" : "h2");

  const heading = (
    <div>
      {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
      <Tag id={id} className={cn(titleSizes[titleSize], "max-w-[22ch]")}>
        <Emphasis text={title} />
      </Tag>
    </div>
  );

  const body =
    intro || children ? (
      <div>
        {intro ? (
          <p className="max-w-[56ch] text-body-lg text-muted in-data-[tone=dark]:text-primary-muted">
            {intro}
          </p>
        ) : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    ) : null;

  if (layout === "split") {
    return (
      <div className={cn("grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8", className)}>
        <div className="lg:col-span-7">{heading}</div>
        {body ? <div className="lg:col-span-5 lg:pb-2">{body}</div> : null}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {heading}
      {body}
    </div>
  );
}
