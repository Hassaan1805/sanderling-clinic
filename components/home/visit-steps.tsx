import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/heading";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/shared/reveal";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { bookingHref } from "@/lib/links";

const { home, ui } = siteConfig;

/** The page's one dark section: three steps with oversized numerals. */
export function VisitSteps() {
  const { steps } = home;

  return (
    <Section tone="dark" aria-labelledby="steps-title">
      <Container>
        <SectionHeading id="steps-title" layout="split" eyebrow={steps.eyebrow} title={steps.title}>
          <ButtonLink href={bookingHref} variant="inverse" size="lg">
            {ui.ctas.book}
            <ButtonArrow />
          </ButtonLink>
        </SectionHeading>

        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-20">
          {steps.items.map((step, index) => (
            <li key={step.title} className="border-t border-primary-muted/40 pt-6">
              <Reveal index={index}>
                <span
                  aria-hidden="true"
                  className="tabular block font-heading text-[3.5rem] leading-none text-primary-muted lg:text-[4.5rem]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 text-h3 font-medium">{step.title}</h3>
                <p className="mt-3 max-w-[38ch] text-primary-muted">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
