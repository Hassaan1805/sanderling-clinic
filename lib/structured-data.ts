import { siteConfig } from "@/config/site";
import type { Faq, OpeningHours, Service } from "@/config/types";
import { absoluteUrl } from "@/lib/seo";

/**
 * schema.org structured data built from config/site.ts.
 * Rendered with <JsonLd> (components/shared/json-ld.tsx).
 * Check output with https://search.google.com/test/rich-results after launch.
 */

const dentistId = absoluteUrl("/#dentist");

/** schema.org FAQPage for a list of questions shown on the page. */
export function faqPageSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/**
 * One OpeningHoursSpecification per distinct time range, listing every day
 * that uses it. Split shifts become two entries for that day; closed days
 * (empty intervals) are left out, which schema.org reads as closed.
 */
export function openingHoursSpecification(hours: OpeningHours = siteConfig.hours) {
  const byRange = new Map<string, { opens: string; closes: string; days: string[] }>();

  for (const entry of hours) {
    for (const { opens, closes } of entry.intervals) {
      const key = `${opens}-${closes}`;
      const range = byRange.get(key) ?? { opens, closes, days: [] };
      range.days.push(`https://schema.org/${entry.day}`);
      byRange.set(key, range);
    }
  }

  return [...byRange.values()].map((range) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: range.days,
    opens: range.opens,
    closes: range.closes,
  }));
}

/**
 * Site-wide LocalBusiness data (Dentist is a LocalBusiness subtype).
 * aggregateRating is only included when the rating is real and verifiable
 * (stats.rating.includeInStructuredData), never for demo numbers.
 */
export function dentistSchema() {
  const { clinic, seo, contact, social, stats, doctors } = siteConfig;
  const { address } = contact;
  const languages = [...new Set(doctors.flatMap((doctor) => doctor.languages))];

  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": dentistId,
    name: clinic.name,
    description: clinic.description,
    slogan: clinic.tagline,
    url: absoluteUrl("/"),
    image: absoluteUrl(seo.ogImage.src),
    ...(clinic.logo.image ? { logo: absoluteUrl(clinic.logo.image.src) } : {}),
    telephone: contact.phone.e164,
    email: contact.email,
    foundingDate: String(clinic.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.street}, ${address.area}`,
      addressLocality: address.city,
      addressRegion: address.region,
      ...(address.postalCode ? { postalCode: address.postalCode } : {}),
      addressCountry: address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: contact.geo.lat,
      longitude: contact.geo.lng,
    },
    hasMap: contact.mapLink,
    openingHoursSpecification: openingHoursSpecification(),
    ...(seo.priceRange ? { priceRange: seo.priceRange } : {}),
    currenciesAccepted: siteConfig.currency.code,
    ...(languages.length > 0 ? { knowsLanguage: languages } : {}),
    ...(social.length > 0 ? { sameAs: social.map((item) => item.url) } : {}),
    ...(stats.rating.includeInStructuredData
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: stats.rating.value,
            reviewCount: stats.rating.count,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };
}

/** Breadcrumb trail, e.g. Home › Treatments › Teeth Whitening. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** A treatment page described as a MedicalProcedure offered by the clinic. */
export function medicalProcedureSchema(service: Service) {
  const path = `/services/${service.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.title,
    description: service.metaDescription ?? service.shortDescription,
    url: absoluteUrl(path),
    image: absoluteUrl(service.image.src),
    bodyLocation: "Mouth",
    howPerformed: service.procedure.map((step) => `${step.title}: ${step.description}`).join(" "),
    followup: service.recovery,
    mainEntityOfPage: absoluteUrl(path),
  };
}
