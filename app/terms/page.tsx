import { siteConfig } from "@/config/site";
import { LegalPage } from "@/components/layout/legal-page";
import { pageMetadata } from "@/lib/seo";

const { legal } = siteConfig;

export const metadata = pageMetadata({
  title: legal.terms.title,
  description: legal.terms.intro,
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage document={legal.terms} />;
}
