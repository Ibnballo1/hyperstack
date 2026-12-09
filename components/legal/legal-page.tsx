import type { ReactNode } from "react";
import Link from "next/link";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { siteConfig } from "@/lib/site";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Section tone="navy" aria-labelledby="legal-heading">
        <SectionHeading
          as="h1"
          id="legal-heading"
          tone="navy"
          align="left"
          title={title}
          description={`Last updated: ${updated}`}
        />
      </Section>
      <Section>
        <div className="mx-auto max-w-3xl space-y-10">{children}</div>
      </Section>
    </>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl font-bold text-navy sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-slate-dark [&_a]:font-medium [&_a]:text-electric [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        {children}
      </div>
    </section>
  );
}

export function ContactLine() {
  return siteConfig.email ? (
    <p>
      You can contact us at{" "}
      <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or through
      our <Link href="/contact">contact page</Link>.
    </p>
  ) : (
    <p>
      You can contact us through our <Link href="/contact">contact page</Link>.
    </p>
  );
}
