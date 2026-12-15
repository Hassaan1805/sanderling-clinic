import { siteConfig } from "@/config/site";
import { LegalPage } from "@/components/layout/legal-page";
import { emailHref, phoneHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

const { legal, contact, ui } = siteConfig;

export const metadata = pageMetadata({
  title: legal.privacy.title,
  description: legal.privacy.intro,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage document={legal.privacy}>
      <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
        <dt className="text-muted">{ui.footer.email}</dt>
        <dd>
          <a href={emailHref} className="link-underline text-primary">
            {contact.email}
          </a>
        </dd>
        <dt className="text-muted">{ui.footer.phone}</dt>
        <dd>
          <a href={phoneHref} className="link-underline tabular text-primary">
            {contact.phone.display}
          </a>
        </dd>
      </dl>
    </LegalPage>
  );
}
