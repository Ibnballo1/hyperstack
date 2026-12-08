import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/sections/project-card";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { featuredProjects } from "@/content/projects";

export function FeaturedWork() {
  return (
    <Section aria-labelledby="work-heading">
      <SectionHeading
        id="work-heading"
        eyebrow="Our work"
        title="Selected projects"
        description="Products and websites we have built. Each one is labelled so you can see exactly what it is."
      />
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Link
          href="/our-work"
          className="inline-flex items-center gap-1 text-sm font-semibold text-electric hover:underline"
        >
          View all projects
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </Section>
  );
}
