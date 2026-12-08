import { principles } from "@/content/home";

export function PrinciplesGrid() {
  return (
    <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {principles.map(({ title, description, icon: Icon }) => (
        <li
          key={title}
          className="rounded-xl border border-white/10 bg-white/5 p-6"
        >
          <Icon aria-hidden="true" className="size-6 text-cyan" />
          <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {description}
          </p>
        </li>
      ))}
    </ul>
  );
}
