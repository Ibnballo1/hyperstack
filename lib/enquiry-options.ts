import { services } from "@/content/services";

export type Option = { value: string; label: string };

export const serviceOptions: Option[] = [
  ...services.map((s) => ({ value: s.slug, label: s.title })),
  { value: "not-sure", label: "Not sure yet" },
];

export const budgetOptions: Option[] = [
  { value: "under-1k", label: "Under $1,000" },
  { value: "1k-5k", label: "$1,000 to $5,000" },
  { value: "5k-15k", label: "$5,000 to $15,000" },
  { value: "15k-plus", label: "$15,000 or more" },
  { value: "not-sure", label: "Not sure yet" },
];

export const timelineOptions: Option[] = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-month", label: "Within 1 month" },
  { value: "1-3-months", label: "1 to 3 months" },
  { value: "3-6-months", label: "3 to 6 months" },
  { value: "flexible", label: "Flexible" },
];

export function labelFor(options: Option[], value: string): string {
  return options.find((o) => o.value === value)?.label ?? "";
}
