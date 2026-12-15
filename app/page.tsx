import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { BeforeAfter } from "@/components/home/before-after";
import { Doctors } from "@/components/home/doctors";
import { FaqSection } from "@/components/home/faq-section";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { ServicesIndex } from "@/components/home/services-index";
import { Testimonials } from "@/components/home/testimonials";
import { VisitSteps } from "@/components/home/visit-steps";
import { WhyUs } from "@/components/home/why-us";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/*
 * Section order and tones (DESIGN.md §4):
 * hero · services (sunk) · why us · doctors (sunk) · gallery · testimonials (sunk)
 * · steps (dark) · FAQ · final CTA (dark)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesIndex />
      <WhyUs />
      {siteConfig.doctors.length > 0 ? <Doctors /> : null}
      {siteConfig.gallery.length > 0 ? <BeforeAfter /> : null}
      {siteConfig.testimonials.length > 0 ? <Testimonials /> : null}
      <VisitSteps />
      <FaqSection />
      <FinalCta />
    </>
  );
}
