import type { ReactNode } from "react";
import { Emphasis } from "@/components/shared/emphasis";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Eyebrow } from "./heading";

/** Top of every inner page: eyebrow, the page's single H1, intro and optional actions. */
export function PageHero({
  eyebrow,
  title,
  intro,
  before,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Rendered above the eyebrow, e.g. a breadcrumb. */
  before?: ReactNode;
  /** Rendered under the intro, e.g. buttons. */
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("pt-10 pb-12 sm:pt-14 lg:pt-20 lg:pb-16", className)}>
      <Container>
        {before}
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="mt-5 max-w-[18ch] text-h1 font-normal">
          <Emphasis text={title} />
        </h1>
        {intro ? <p className="mt-6 max-w-[56ch] text-body-lg text-muted">{intro}</p> : null}
        {children ? <div className="mt-9">{children}</div> : null}
      </Container>
    </section>
  );
}
