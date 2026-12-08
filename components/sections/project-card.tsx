import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectBadges } from "@/components/sections/project-badges";
import { ProjectMedia } from "@/components/sections/project-media";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-white p-4 transition duration-200 hover:-translate-y-1 hover:border-electric/40 hover:shadow-lg focus-within:border-electric/40">
      <ProjectMedia project={project} />
      <div className="mt-5 flex flex-1 flex-col">
        <ProjectBadges project={project} />
        <h3 className="mt-3 text-lg font-semibold text-navy">
          {project.title}
        </h3>
        <p className="text-sm text-slate-dark">{project.category}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-dark">
          {project.summary}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-cloud px-2 py-1 text-xs font-medium text-slate-dark"
            >
              {tech}
            </li>
          ))}
        </ul>
        <Link
          href={`/our-work/${project.slug}`}
          className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-electric after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
        >
          View project
          <span className="sr-only">: {project.title}</span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
