import { cn } from "@/lib/utils";

export type Tone = "white" | "cloud" | "navy";

const toneClasses: Record<Tone, string> = {
  white: "bg-white text-navy",
  cloud: "bg-cloud text-navy",
  navy: "bg-navy text-white",
};

type SectionProps = {
  tone?: Tone;
  id?: string;
  className?: string;
  children: React.ReactNode;
  "aria-labelledby"?: string;
};

export function Section({
  tone = "white",
  id,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-16 sm:py-20 lg:py-24", toneClasses[tone], className)}
      {...rest}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
