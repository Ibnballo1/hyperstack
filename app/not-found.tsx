import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/sections/section";
import { buttonVariants } from "@/components/ui/button";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Section tone="navy" aria-labelledby="not-found-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan">
          Error 404
        </p>
        <h1
          id="not-found-heading"
          className="mt-3 text-4xl font-bold text-white sm:text-5xl"
        >
          This page couldn&apos;t be found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          The page may have moved or the address may be mistyped. Here are some
          places to go instead.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
          >
            Back to home
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-white/30 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:w-auto"
          >
            Contact us
          </Link>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="inline-block rounded-full border border-white/20 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-white hover:text-white"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
