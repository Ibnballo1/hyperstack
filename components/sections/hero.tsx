import Link from "next/link";
import { HeroGraphic } from "@/components/sections/hero-graphic";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div className="fade-up">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-cyan">
            Software · AI · Automation
          </p>
          <h1
            id="hero-heading"
            className="text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl"
          >
            Building Digital Solutions. Empowering Businesses.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We help businesses turn ideas and operational challenges into
            powerful digital solutions through custom software development, AI
            integration and intelligent automation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/services"
              className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
            >
              Explore Our Services
            </Link>
            <Link
              href="/request-a-quote"
              className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-white/30 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Start a Project
            </Link>
          </div>
        </div>
        <HeroGraphic className="mx-auto w-full max-w-md lg:max-w-lg" />
      </div>
    </section>
  );
}
