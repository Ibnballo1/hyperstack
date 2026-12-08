import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { PrinciplesGrid } from "@/components/sections/principles-grid";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { services } from "@/content/services";
import { siteConfig } from "@/lib/site";
import { FeaturedWork } from "@/components/sections/featured-work";

export const metadata: Metadata = {
  description:
    "Hyperstack Software Solution builds custom software, websites, mobile apps, AI solutions and business automation for businesses and organisations worldwide.",
  alternates: { canonical: "/" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  description: siteConfig.description,
  ...(siteConfig.email && { email: siteConfig.email }),
  ...(siteConfig.facebookUrl && { sameAs: [siteConfig.facebookUrl] }),
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <Hero />

      <Section aria-labelledby="intro-heading">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            id="intro-heading"
            eyebrow="Who we are"
            title="Technology that solves real business problems"
          />
          <p className="mt-6 text-base leading-relaxed text-slate-dark sm:text-lg">
            Hyperstack Software Solution helps businesses, startups and
            organisations solve operational challenges, improve efficiency and
            build digital products. We combine software engineering, artificial
            intelligence and intelligent automation, always starting with the
            problem you need solved.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-electric hover:underline"
          >
            More about Hyperstack
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </Section>

      <Section tone="cloud" aria-labelledby="services-heading">
        <SectionHeading
          id="services-heading"
          tone="cloud"
          eyebrow="What we do"
          title="Our Services"
          description="Seven service areas that cover how modern businesses build, automate and grow."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </Section>

      <Section tone="navy" aria-labelledby="why-heading">
        <SectionHeading
          id="why-heading"
          tone="navy"
          eyebrow="Why Hyperstack"
          title="How we work"
          description="The principles behind every project we take on."
        />
        <PrinciplesGrid />
      </Section>

      <FeaturedWork />

      <Section tone="cloud" aria-labelledby="industries-heading">
        <SectionHeading
          id="industries-heading"
          tone="cloud"
          eyebrow="Industries"
          title="Industries we can support"
          description="Our solutions adapt to different sectors. Here is where we can help."
        />
        <IndustriesGrid />
      </Section>

      <Section aria-labelledby="process-heading">
        <SectionHeading
          id="process-heading"
          eyebrow="Our process"
          title="From first conversation to long-term support"
          description="A clear, six-stage approach so you always know what happens next."
        />
        <ProcessSteps />
      </Section>

      <CtaBand />
    </>
  );
}
