import Link from "next/link";
import { Section } from "@/components/sections/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type CtaBandProps = {
  title?: string;
  description?: string;
};

export function CtaBand({
  title = "Let's discuss your project",
  description = "Tell us about the challenge you want to solve. We'll help you work out the right digital solution.",
}: CtaBandProps) {
  return (
    <Section tone="navy" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-3xl text-center">
        <h2
          id="cta-heading"
          className="text-3xl font-bold text-white sm:text-4xl"
        >
          {title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/request-a-quote"
            className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
          >
            Start a Project
          </Link>
          <a
            href={whatsappLink(
              `Hello ${siteConfig.shortName}, I'd like to discuss a project.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-white/30 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:w-auto"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </Section>
  );
}
