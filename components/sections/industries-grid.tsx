import Link from "next/link";
import { industries } from "@/content/home";

export function IndustriesGrid() {
  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {industries.map(({ slug, title, description, icon: Icon }) => (
        <li key={slug}>
          <Link
            href={`/industries#${slug}`}
            className="flex h-full flex-col rounded-xl border border-border bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-electric/40 hover:shadow-md"
          >
            <Icon aria-hidden="true" className="size-6 text-electric" />
            <span className="mt-3 text-base font-semibold text-navy">
              {title}
            </span>
            <span className="mt-1 text-sm leading-relaxed text-slate-dark">
              {description}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
