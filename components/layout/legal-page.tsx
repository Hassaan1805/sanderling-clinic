import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import type { LegalDocument } from "@/config/types";
import { Container } from "./container";

const { legal } = siteConfig;

/**
 * Shared layout for Privacy and Terms. Shows a visible "replace before
 * launch" banner whenever config.legal.placeholderNotice is set.
 */
export function LegalPage({
  document,
  children,
}: {
  document: LegalDocument;
  children?: ReactNode;
}) {
  return (
    <article className="pt-10 pb-[72px] sm:pt-14 lg:pt-20 lg:pb-32">
      <Container size="narrow">
        {legal.placeholderNotice ? (
          <p
            role="note"
            className="mb-10 flex items-start gap-3 rounded-md bg-accent-soft p-5 text-small font-medium text-accent-hover"
          >
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            {legal.placeholderNotice}
          </p>
        ) : null}

        <h1 className="text-h1 font-normal">{document.title}</h1>
        <p className="mt-4 text-small text-muted">
          {legal.lastUpdatedLabel}: {document.lastUpdated}
        </p>
        <p className="mt-8 text-body-lg text-muted">{document.intro}</p>

        {document.sections.map((section) => (
          <section key={section.heading} className="mt-12 border-t border-border pt-8">
            <h2 className="text-h3 font-medium">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-[68ch]">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        {children}
      </Container>
    </article>
  );
}
