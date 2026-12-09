import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { serviceOptions } from "@/lib/enquiry-options";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Tell us about your software, website, mobile app, AI or automation project and request a quote from Hyperstack Software Solution.",
  alternates: { canonical: "/request-a-quote" },
};

const nextSteps = [
  {
    title: "We review your request",
    text: "We read the details you send and consider what your project needs.",
  },
  {
    title: "We may follow up",
    text: "If anything is unclear, we may ask questions or suggest a short call.",
  },
  {
    title: "We discuss your options",
    text: "We talk through a suitable approach, scope and cost with you.",
  },
];

export default async function RequestQuotePage(props: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await props.searchParams;
  const defaultService =
    typeof service === "string" &&
    serviceOptions.some((o) => o.value === service)
      ? service
      : "";

  return (
    <>
      <Section tone="navy" aria-labelledby="quote-heading">
        <SectionHeading
          as="h1"
          id="quote-heading"
          tone="navy"
          align="left"
          eyebrow="Request a quote"
          title="Tell us about your project"
          description="Three short steps. The more detail you can share, the better we can help. Budget and timeline are optional."
        />
      </Section>

      <Section aria-labelledby="quote-form-heading">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 id="quote-form-heading" className="sr-only">
              Quote request form
            </h2>
            <EnquiryForm source="quote" defaultService={defaultService} />
          </div>

          <aside
            aria-label="What happens next"
            className="h-fit rounded-xl border border-border bg-cloud p-6"
          >
            <h2 className="text-lg font-semibold text-navy">
              What happens next
            </h2>
            <ol className="mt-5 space-y-5">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-electric text-sm font-bold text-white"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-dark">
                      {s.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </Section>
    </>
  );
}
