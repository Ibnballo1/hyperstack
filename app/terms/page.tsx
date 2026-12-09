import type { Metadata } from "next";
import Link from "next/link";
import {
  ContactLine,
  LegalPage,
  LegalSection,
} from "@/components/legal/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "The terms that apply to your use of the Hyperstack Software Solution website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" updated="9 December 2026">
      <LegalSection title="Using this website">
        <p>
          By using this website you agree to these terms. If you do not agree,
          please do not use the site. The website is operated by{" "}
          {siteConfig.name}.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>You agree not to:</p>
        <ul>
          <li>Use the website unlawfully or to harm others.</li>
          <li>
            Attempt to disrupt, overload or gain unauthorised access to the
            website or its systems.
          </li>
          <li>
            Submit false, misleading or automated spam enquiries through our
            forms.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Information on this website">
        <p>
          The website describes our services in general terms. It is not an
          offer or a contract. Any quote or proposal we provide is an estimate
          until the work is agreed in writing, and work is carried out under a
          separate written agreement or statement of work.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual property">
        <p>
          The website&apos;s design, text, graphics and code, including the
          Hyperstack name and logo, belong to {siteConfig.name} or its
          licensors. You may view and share pages for personal or business
          reference, but you may not copy, modify or reuse our branding or
          content without permission. Project names, logos and websites shown in
          our portfolio belong to their respective owners.
        </p>
      </LegalSection>

      <LegalSection title="Third-party links">
        <p>
          The website links to external sites, including live project websites.
          We do not control these sites and are not responsible for their
          content, availability or practices.
        </p>
      </LegalSection>

      <LegalSection title="No warranty">
        <p>
          We work to keep the website accurate and available, but it is provided
          &ldquo;as is&rdquo; without warranties of any kind. We do not
          guarantee that it will always be uninterrupted or error-free.
        </p>
      </LegalSection>

      <LegalSection title="Limitation of liability">
        <p>
          To the extent permitted by law, {siteConfig.name} is not liable for
          any indirect or consequential loss arising from your use of this
          website. Nothing in these terms limits liability that cannot be
          limited by law.
        </p>
      </LegalSection>

      <LegalSection title="Privacy">
        <p>
          How we handle personal information is described in our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection title="Governing law">
        <p>
          These terms are governed by the laws of the Federal Republic of
          Nigeria, and any dispute relating to them is subject to the courts of
          Nigeria.
        </p>
      </LegalSection>

      <LegalSection title="Changes to these terms">
        <p>
          We may update these terms from time to time. The date at the top shows
          when they were last changed, and continued use of the website means
          you accept the updated terms.
        </p>
      </LegalSection>

      <LegalSection title="Contact us">
        <ContactLine />
      </LegalSection>
    </LegalPage>
  );
}
