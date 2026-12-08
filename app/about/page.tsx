import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import {
  approach,
  commitments,
  mission,
  values,
  vision,
} from "@/content/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Hyperstack Software Solution combines software engineering, AI and intelligent automation to help businesses innovate, operate smarter and grow.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Section tone="navy" aria-labelledby="about-heading">
        <SectionHeading
          as="h1"
          id="about-heading"
          tone="navy"
          align="left"
          eyebrow="About Hyperstack"
          title="A technology partner focused on practical results"
          description="We combine software engineering, artificial intelligence and intelligent automation to help businesses innovate, operate smarter and grow."
        />
      </Section>

      <Section aria-labelledby="who-heading">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            id="who-heading"
            align="left"
            eyebrow="Who we are"
            title="Digital solutions built around your needs"
          />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-dark sm:text-lg">
            <p>
              Hyperstack Software Solution is a digital solutions and technology
              company. We help businesses, startups and organisations solve
              operational challenges, improve efficiency, build digital products
              and grow through software engineering, artificial intelligence and
              intelligent automation.
            </p>
            <p>
              We work with clients locally and internationally. Whether you need
              a website, a custom system, a mobile app or a way to automate
              repetitive work, we start by understanding the problem and then
              build a solution that fits it.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="cloud" aria-labelledby="mission-heading">
        <h2 id="mission-heading" className="sr-only">
          Mission and vision
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-white p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-electric">
              Our mission
            </p>
            <p className="mt-4 font-heading text-xl font-semibold leading-snug text-navy sm:text-2xl">
              {mission}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-white p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-electric">
              Our vision
            </p>
            <p className="mt-4 font-heading text-xl font-semibold leading-snug text-navy sm:text-2xl">
              {vision}
            </p>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="values-heading">
        <SectionHeading
          id="values-heading"
          eyebrow="Our values"
          title="What guides our work"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ title, text, icon: Icon }) => (
            <li
              key={title}
              className="rounded-xl border border-border bg-white p-6"
            >
              <div className="flex size-12 items-center justify-center rounded-lg bg-cloud text-electric">
                <Icon aria-hidden="true" className="size-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-dark">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="navy" aria-labelledby="approach-heading">
        <SectionHeading
          id="approach-heading"
          tone="navy"
          eyebrow="Our approach"
          title="How we think about technology"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {approach.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="commitment-heading">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            id="commitment-heading"
            align="left"
            eyebrow="Our commitment"
            title="What you can expect from us"
          />
          <ul className="mt-8 space-y-4">
            {commitments.map((c) => (
              <li key={c} className="flex gap-3 text-slate-dark">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-electric"
                />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand
        title="Let's talk about what you want to build"
        description="Tell us about your challenge or idea and we'll help you plan the next step."
      />
    </>
  );
}
