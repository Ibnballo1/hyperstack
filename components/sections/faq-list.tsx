import { ChevronDown } from "lucide-react";

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto mt-12 max-w-3xl divide-y divide-border rounded-xl border border-border bg-white">
      {faqs.map((faq) => (
        <details key={faq.q} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-navy">
            {faq.q}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-electric transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-slate-dark">
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}
