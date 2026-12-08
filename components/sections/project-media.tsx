import Image from "next/image";
import type { Project } from "@/content/projects";
import { getProjectImage } from "@/lib/project-image";

export function ProjectMedia({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const src = getProjectImage(project.slug);
  const host = project.liveUrl ? new URL(project.liveUrl).host : project.title;

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-cloud">
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b border-border bg-white px-3 py-2"
      >
        <span className="size-2.5 rounded-full bg-slate/30" />
        <span className="size-2.5 rounded-full bg-slate/30" />
        <span className="size-2.5 rounded-full bg-slate/30" />
        <span className="ml-3 truncate rounded bg-cloud px-2 py-0.5 text-xs text-slate-dark">
          {host}
        </span>
      </div>
      <div className="relative aspect-[16/10]">
        {src ? (
          <Image
            src={src}
            alt={`${project.title} website screenshot`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top"
            priority={priority}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-navy p-6 text-center">
            <span className="font-heading text-xl font-bold text-white">
              {project.title}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
