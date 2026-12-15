import { siteConfig } from "@/config/site";
import type { Faq } from "@/config/types";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/heading";
import { Section, type SectionTone } from "@/components/layout/section";
import { BrandIcon } from "@/components/shared/brand-icons";
import { JsonLd } from "@/components/shared/json-ld";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { whatsappHref } from "@/lib/links";
import { faqPageSchema } from "@/lib/structured-data";

const { home } = siteConfig;

/**
 * Sticky intro (left) + accordion (right), with FAQPage structured data.
 * Reused on service pages with that service's FAQs.
 */
export function FaqSection({
  faqs = siteConfig.faqs,
  eyebrow = home.faq.eyebrow,
  title = home.faq.title,
  intro = home.faq.intro,
  tone = "default",
}: {
  faqs?: Faq[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: SectionTone;
}) {
  if (faqs.length === 0) return null;

  return (
    <Section tone={tone} aria-labelledby="faq-title">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <SectionHeading id="faq-title" eyebrow={eyebrow} title={title} intro={intro}>
            <ButtonLink
              href={whatsappHref()}
              variant="secondary"
              icon={<BrandIcon name="whatsapp" />}
            >
              {home.faq.cta}
            </ButtonLink>
          </SectionHeading>
        </div>
        <Accordion
          className="lg:col-span-7 lg:col-start-6"
          items={faqs.map((faq) => ({ title: faq.question, content: <p>{faq.answer}</p> }))}
        />
      </Container>
      <JsonLd data={faqPageSchema(faqs)} />
    </Section>
  );
}
