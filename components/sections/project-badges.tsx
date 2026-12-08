import { kindLabels, statusLabels, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

const kindStyles: Record<Project["kind"], string> = {
  client: "bg-navy text-white",
  personal: "bg-electric/10 text-electric",
  demo: "bg-slate/15 text-slate-dark",
};

export function ProjectBadges({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      <span
        className={cn(
          "rounded-full px-2.5 py-1 text-xs font-semibold",
          kindStyles[project.kind],
        )}
      >
        {kindLabels[project.kind]}
      </span>
      <span className="rounded-full border border-border px-2.5 py-1 text-xs font-medium text-slate-dark">
        {statusLabels[project.status]}
      </span>
    </div>
  );
}
