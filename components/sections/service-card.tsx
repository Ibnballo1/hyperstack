import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-electric/40 hover:shadow-lg focus-within:border-electric/40">
      <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-cloud text-electric">
        <Icon aria-hidden="true" className="size-6" />
      </div>
      <h3 className="text-lg font-semibold text-navy">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-dark">
        {service.short}
      </p>
      <Link
        href={`/services/${service.slug}`}
        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-electric after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
      >
        Learn more
        <span className="sr-only"> about {service.title}</span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform group-hover:translate-x-1"
        />
      </Link>
    </article>
  );
}
