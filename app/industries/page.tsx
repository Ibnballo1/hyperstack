import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { ProjectBadges } from "@/components/sections/project-badges";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { industries } from "@/content/home";
import { industryDetails } from "@/content/industry-details";
import { getProject } from "@/content/projects";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "How Hyperstack's software, AI and automation services can support real estate, education, retail, professional services, hospitality, fintech and startups.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <Section tone="navy" aria-labelledby="industries-page-heading">
        <SectionHeading
          as="h1"
          id="industries-page-heading"
          tone="navy"
          align="left"
          eyebrow="Industries"
          title="Solutions that adapt to your sector"
          description="Different industries share many of the same needs: clearer operations, better customer experience and less manual work. Here is how we can help in each."
        />
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-400">
          Where we have built a related project, we link to it and label it
          clearly. Where we haven&apos;t, we describe how our services can help,
          not specialist experience we haven&apos;t earned.
        </p>
      </Section>

      {industryDetails.map((detail, index) => {
        const industry = industries.find((i) => i.slug === detail.slug);
        if (!industry) return null;
        const Icon = industry.icon;
        const tone = index % 2 === 0 ? "white" : "cloud";
        const headingId = `${detail.slug}-heading`;
        const related = detail.projectSlugs
          .map((s) => getProject(s))
          .filter((p): p is NonNullable<typeof p> => Boolean(p));
        const relatedServices = services.filter((s) =>
          detail.serviceSlugs.includes(s.slug),
        );

        return (
          <Section
            key={detail.slug}
            id={detail.slug}
            tone={tone}
            className="scroll-mt-20"
            aria-labelledby={headingId}
          >
            <div className="grid gap-10 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <div className="flex size-12 items-center justify-center rounded-lg bg-white text-electric shadow-sm ring-1 ring-border">
                  <Icon aria-hidden="true" className="size-6" />
                </div>
                <h2
                  id={headingId}
                  className="mt-5 text-2xl font-bold text-navy sm:text-3xl"
                >
                  {industry.title}
                </h2>
                <p className="mt-4 leading-relaxed text-slate-dark">
                  {detail.intro}
                </p>
                {detail.note && (
                  <p className="mt-4 text-sm leading-relaxed text-slate-dark">
                    {detail.note}
                  </p>
                )}
              </div>

              <div className="space-y-8 lg:col-span-3">
                <div>
                  <h3 className="text-base font-semibold text-navy">
                    How we can help
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {detail.help.map((item) => (
                      <li key={item} className="flex gap-3 text-slate-dark">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 size-5 shrink-0 text-electric"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-navy">
                    Relevant services
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {relatedServices.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="inline-block rounded-full border border-border bg-white px-3 py-1.5 text-sm font-medium text-navy transition-colors hover:border-electric hover:text-electric"
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {related.length > 0 && (
                  <div>
                    <h3 className="text-base font-semibold text-navy">
                      Related work
                    </h3>
                    <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                      {related.map((p) => (
                        <li
                          key={p.slug}
                          className="rounded-lg border border-border bg-white p-4"
                        >
                          <p className="font-semibold text-navy">{p.title}</p>
                          <div className="mt-2">
                            <ProjectBadges project={p} />
                          </div>
                          <Link
                            href={`/our-work/${p.slug}`}
                            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric hover:underline"
                          >
                            View project
                            <span className="sr-only">: {p.title}</span>
                            <ArrowRight aria-hidden="true" className="size-4" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </Section>
        );
      })}

      <CtaBand
        title="Don't see your industry?"
        description="The same services can support many other sectors. Tell us about your business and we'll explain how we can help."
      />
    </>
  );
}
