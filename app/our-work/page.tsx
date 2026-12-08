import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { ProjectCard } from "@/components/sections/project-card";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { kindLabels, kindNotes, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Websites, web applications and digital products built by Hyperstack Software Solution, each clearly labelled as a client or personal project.",
  alternates: { canonical: "/our-work" },
};

export default function OurWorkPage() {
  const usedKinds = [...new Set(projects.map((p) => p.kind))];

  return (
    <>
      <Section tone="navy" aria-labelledby="work-page-heading">
        <SectionHeading
          as="h1"
          id="work-page-heading"
          tone="navy"
          align="left"
          eyebrow="Our work"
          title="Projects we have built"
          description="A transparent look at our work. Every project shows whether it was built for a client or developed independently."
        />
      </Section>

      <Section aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="sr-only">
          All projects
        </h2>
        <dl className="mb-10 grid gap-4 rounded-xl bg-cloud p-5 text-sm sm:grid-cols-2">
          {usedKinds.map((kind) => (
            <div key={kind}>
              <dt className="font-semibold text-navy">{kindLabels[kind]}</dt>
              <dd className="text-slate-dark">{kindNotes[kind]}</dd>
            </div>
          ))}
        </dl>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Have a project in mind?"
        description="Tell us what you want to build and we'll help you plan the right solution."
      />
    </>
  );
}
