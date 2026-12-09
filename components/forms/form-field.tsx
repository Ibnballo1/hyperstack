import type { ReactNode } from "react";

export const controlClass =
  "block w-full rounded-lg border border-input bg-white px-3 py-2.5 text-base text-navy shadow-xs outline-none transition placeholder:text-slate focus-visible:border-electric focus-visible:ring-2 focus-visible:ring-electric/30 aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/20 disabled:opacity-60";

type ControlProps = {
  id: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: (props: ControlProps) => ReactNode;
};

export function FormField({
  id,
  label,
  error,
  hint,
  optional,
  children,
}: FormFieldProps) {
  const describedBy =
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-navy"
      >
        {label}
        {optional && (
          <span className="font-normal text-slate-dark"> (optional)</span>
        )}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
      })}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate-dark">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
