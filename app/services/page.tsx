import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Website development, custom software, mobile apps, business automation, AI solutions, e-commerce and IT integrations from Hyperstack Software Solution.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Section tone="navy" aria-labelledby="services-page-heading">
        <SectionHeading
          as="h1"
          id="services-page-heading"
          tone="navy"
          align="left"
          eyebrow="Services"
          title="Software, AI and automation for your business"
          description="Seven service areas that cover how modern businesses build, automate and grow. Pick the one that fits, or tell us your challenge and we'll help you choose."
        />
      </Section>

      <Section aria-labelledby="all-services-heading">
        <h2 id="all-services-heading" className="sr-only">
          All services
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Not sure which service you need?"
        description="Describe the problem you want to solve and we'll suggest a sensible way forward."
      />
    </>
  );
}
