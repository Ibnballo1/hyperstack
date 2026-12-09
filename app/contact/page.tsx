import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { siteConfig, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Hyperstack Software Solution about software development, AI, automation, websites or mobile apps.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Section tone="navy" aria-labelledby="contact-heading">
        <SectionHeading
          as="h1"
          id="contact-heading"
          tone="navy"
          align="left"
          eyebrow="Contact"
          title="Let's talk about your project"
          description="Tell us what you're trying to achieve. We'll review your message and get back to you."
        />
      </Section>

      <Section aria-labelledby="contact-form-heading">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2
              id="contact-form-heading"
              className="mb-6 text-2xl font-bold text-navy"
            >
              Send us a message
            </h2>
            <EnquiryForm source="contact" />
          </div>

          <aside
            aria-label="Other ways to reach us"
            className="h-fit space-y-6 rounded-xl border border-border bg-cloud p-6"
          >
            <h2 className="text-lg font-semibold text-navy">
              Other ways to reach us
            </h2>
            <ul className="space-y-5 text-sm">
              {siteConfig.email && (
                <li>
                  <p className="font-medium text-navy">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-electric hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </li>
              )}
              <li>
                <p className="font-medium text-navy">WhatsApp</p>
                <a
                  href={whatsappLink(
                    `Hello ${siteConfig.shortName}, I'd like to discuss a project.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-electric hover:underline"
                >
                  +{siteConfig.whatsappNumber}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              {siteConfig.facebookUrl && (
                <li>
                  <p className="font-medium text-navy">Facebook</p>
                  <a
                    href={siteConfig.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-electric hover:underline"
                  >
                    Visit our page
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
            </ul>
            <p className="border-t border-border pt-5 text-sm leading-relaxed text-slate-dark">
              We read every enquiry and reply as soon as we can. For anything
              urgent, you can also message us on WhatsApp.
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}
