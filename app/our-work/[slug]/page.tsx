import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { ProjectBadges } from "@/components/sections/project-badges";
import { ProjectMedia } from "@/components/sections/project-media";
import { Section } from "@/components/sections/section";
import { buttonVariants } from "@/components/ui/button";
import { getProject, kindNotes, projects } from "@/content/projects";
import { cn } from "@/lib/utils";
import { ogImage } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/our-work/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [ogImage],
    },
  };
}

export default async function ProjectPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <Section tone="navy" aria-labelledby="project-heading">
        <Link
          href="/our-work"
          className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All projects
        </Link>
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan">
            {project.category}
          </p>
          <h1
            id="project-heading"
            className="text-3xl font-bold text-white sm:text-5xl"
          >
            {project.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {project.summary}
          </p>
          <p className="mt-4 text-sm text-slate-400">
            {kindNotes[project.kind]}
          </p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), "mt-8 gap-1")}
            >
              Visit {new URL(project.liveUrl).host}
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </Section>

      <Section aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="sr-only">
          Project overview
        </h2>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <ProjectMedia project={project} priority />
            <div>
              <h3 className="text-xl font-semibold text-navy">The problem</h3>
              <p className="mt-3 leading-relaxed text-slate-dark">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-navy">The solution</h3>
              <p className="mt-3 leading-relaxed text-slate-dark">
                {project.solution}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-navy">Key features</h3>
              <ul className="mt-4 space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-slate-dark">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-electric"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="h-fit rounded-xl border border-border bg-cloud p-6">
            <h3 className="text-base font-semibold text-navy">
              Project details
            </h3>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-medium text-navy">Type</dt>
                <dd className="mt-1">
                  <ProjectBadges project={project} />
                </dd>
              </div>
              <div>
                <dt className="font-medium text-navy">Category</dt>
                <dd className="text-slate-dark">{project.category}</dd>
              </div>
              <div>
                <dt className="font-medium text-navy">Technology</dt>
                <dd className="mt-1 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white px-2 py-1 text-xs font-medium text-slate-dark"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>

      <CtaBand
        title="Want something similar?"
        description="Tell us about your idea and we'll help you plan how to build it."
      />
    </>
  );
}
