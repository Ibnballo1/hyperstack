import { processSteps } from "@/content/home";

export function ProcessSteps() {
  return (
    <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {processSteps.map((step, i) => (
        <li key={step.title} className="xl:border-t xl:border-border xl:pt-6">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-electric text-sm font-bold text-white"
          >
            {i + 1}
          </span>
          <h3 className="mt-4 text-base font-semibold text-navy">
            <span className="sr-only">Step {i + 1}: </span>
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-dark">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
