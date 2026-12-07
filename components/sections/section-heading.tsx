import { cn } from "@/lib/utils";
import type { Tone } from "@/components/sections/section";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: Tone;
  align?: "left" | "center";
  id?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "white",
  align = "center",
  id,
  as: Tag = "h2",
}: SectionHeadingProps) {
  const dark = tone === "navy";
  return (
    <div
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-sm font-semibold uppercase tracking-wider",
            dark ? "text-cyan" : "text-electric",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={cn(
          "text-3xl font-bold sm:text-4xl",
          dark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-slate-300" : "text-slate-dark",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
