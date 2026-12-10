import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqList } from "@/components/sections/faq-list";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { serviceDetails } from "@/content/service-details";
import { services } from "@/content/services";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ogImage } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const detail = serviceDetails[slug];
  if (!detail) return {};
  return {
    title: detail.metaTitle,
    description: detail.metaDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: detail.metaTitle,
      description: detail.metaDescription,
      images: [ogImage],
    },
  };
}

export default async function ServicePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) notFound();

  const Icon = service.icon;
  const others = services.filter((s) => s.slug !== slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: detail.metaDescription,
    url: `${siteConfig.url}/services/${slug}`,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: detail.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />

      <Section tone="navy" aria-labelledby="service-heading">
        <div className="max-w-3xl">
          <div className="mb-5 flex size-14 items-center justify-center rounded-xl bg-white/10 text-cyan">
            <Icon aria-hidden="true" className="size-7" />
          </div>
          <h1
            id="service-heading"
            className="text-3xl font-bold text-white sm:text-5xl"
          >
            {service.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {detail.overview}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/request-a-quote?service=${slug}`}
              className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
            >
              Request a Quote
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-white/30 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Talk to Us
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="cloud" aria-labelledby="problems-heading">
        <SectionHeading
          id="problems-heading"
          tone="cloud"
          eyebrow="The challenge"
          title="Problems we help solve"
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {detail.problems.map((p) => (
            <li
              key={p.title}
              className="rounded-xl border border-border bg-white p-6"
            >
              <h3 className="text-lg font-semibold text-navy">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-dark">
                {p.text}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="offer-heading">
        <SectionHeading
          id="offer-heading"
          eyebrow="What we offer"
          title={`${service.title}: what's included`}
        />
        <ul className="mx-auto mt-12 grid max-w-4xl gap-x-8 gap-y-4 sm:grid-cols-2">
          {detail.offerings.map((item) => (
            <li key={item} className="flex gap-3 text-slate-dark">
              <Check
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-electric"
              />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="navy" aria-labelledby="benefits-heading">
        <SectionHeading
          id="benefits-heading"
          tone="navy"
          eyebrow="Key benefits"
          title="What you can expect"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {detail.benefits.map((b) => (
            <li
              key={b.title}
              className="rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-base font-semibold text-white">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {b.text}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="tech-heading">
        <SectionHeading
          id="tech-heading"
          eyebrow="Technology"
          title="Tools and technologies"
        />
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {detail.technologies.map((t) => (
            <li
              key={t}
              className="rounded-full border border-border bg-cloud px-4 py-2 text-sm font-medium text-navy"
            >
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="cloud" aria-labelledby="process-heading">
        <SectionHeading
          id="process-heading"
          tone="cloud"
          eyebrow="Our process"
          title="How we deliver"
          description="The same six-stage approach on every project, so you always know what happens next."
        />
        <ProcessSteps />
      </Section>

      <Section aria-labelledby="faq-heading">
        <SectionHeading
          id="faq-heading"
          eyebrow="FAQ"
          title="Frequently asked questions"
        />
        <FaqList faqs={detail.faqs} />
      </Section>

      <Section tone="cloud" aria-labelledby="other-services-heading">
        <SectionHeading
          id="other-services-heading"
          tone="cloud"
          title="Explore our other services"
        />
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="inline-block rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-navy transition-colors hover:border-electric hover:text-electric"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title={`Interested in ${service.title.toLowerCase()}?`}
        description="Tell us about your project and we'll help you plan the right solution."
      />
    </>
  );
}
