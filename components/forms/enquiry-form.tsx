"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Check, LoaderCircle } from "lucide-react";
import { FormField, controlClass } from "@/components/forms/form-field";
import { buttonVariants } from "@/components/ui/button";
import {
  budgetOptions,
  serviceOptions,
  timelineOptions,
} from "@/lib/enquiry-options";
import { siteConfig, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { enquirySchema, type Enquiry } from "@/lib/validation";

type Form = UseFormReturn<Enquiry>;
type Status = "idle" | "submitting" | "success" | "error";

const STEP_NAMES = ["Project", "Details", "Contact"] as const;
const STEP_FIELDS: (keyof Enquiry)[][] = [
  ["service", "budget", "timeline"],
  ["message"],
  ["name", "email", "company", "phone"],
];

/* ---------- Field groups ---------- */

function ProjectFields({ form }: { form: Form }) {
  const {
    register,
    formState: { errors },
  } = form;
  return (
    <>
      <FormField
        id="service"
        label="Service required"
        error={errors.service?.message}
      >
        {(p) => (
          <select {...p} {...register("service")} className={controlClass}>
            <option value="">Select a service</option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
      </FormField>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="budget"
          label="Estimated budget"
          optional
          error={errors.budget?.message}
        >
          {(p) => (
            <select {...p} {...register("budget")} className={controlClass}>
              <option value="">Select an option</option>
              {budgetOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          )}
        </FormField>
        <FormField
          id="timeline"
          label="Preferred timeline"
          optional
          error={errors.timeline?.message}
        >
          {(p) => (
            <select {...p} {...register("timeline")} className={controlClass}>
              <option value="">Select an option</option>
              {timelineOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          )}
        </FormField>
      </div>
    </>
  );
}

function MessageField({ form }: { form: Form }) {
  const {
    register,
    formState: { errors },
  } = form;
  return (
    <FormField
      id="message"
      label="Project description"
      hint="What do you want to achieve, who is it for, and are there features or deadlines you already have in mind?"
      error={errors.message?.message}
    >
      {(p) => (
        <textarea
          {...p}
          {...register("message")}
          rows={7}
          className={controlClass}
        />
      )}
    </FormField>
  );
}

function ContactFields({ form }: { form: Form }) {
  const {
    register,
    formState: { errors },
  } = form;
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label="Full name" error={errors.name?.message}>
          {(p) => (
            <input
              {...p}
              {...register("name")}
              type="text"
              autoComplete="name"
              className={controlClass}
            />
          )}
        </FormField>
        <FormField id="email" label="Email" error={errors.email?.message}>
          {(p) => (
            <input
              {...p}
              {...register("email")}
              type="email"
              autoComplete="email"
              className={controlClass}
            />
          )}
        </FormField>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="company"
          label="Company or organisation"
          optional
          error={errors.company?.message}
        >
          {(p) => (
            <input
              {...p}
              {...register("company")}
              type="text"
              autoComplete="organization"
              className={controlClass}
            />
          )}
        </FormField>
        <FormField
          id="phone"
          label="Phone number"
          optional
          hint="Include your country code, for example +234."
          error={errors.phone?.message}
        >
          {(p) => (
            <input
              {...p}
              {...register("phone")}
              type="tel"
              autoComplete="tel"
              className={controlClass}
            />
          )}
        </FormField>
      </div>
    </>
  );
}

/* ---------- Success state ---------- */

function SuccessMessage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="rounded-xl border border-border bg-cloud p-8 outline-none"
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-electric text-white">
        <Check aria-hidden="true" className="size-6" />
      </div>
      <h2 className="mt-5 text-2xl font-bold text-navy">
        Thank you. Your message has been sent.
      </h2>
      <p className="mt-3 leading-relaxed text-slate-dark">
        We have received your details and will review them. A confirmation email
        is on its way. If it doesn&apos;t arrive, please check your spam folder.
      </p>
      <p className="mt-3 leading-relaxed text-slate-dark">
        If you&apos;d like to add anything, you can also message us on WhatsApp.
      </p>
      <a
        href={whatsappLink(
          `Hello ${siteConfig.shortName}, I just sent an enquiry through your website.`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: "outline" }), "mt-6")}
      >
        Message us on WhatsApp
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}

/* ---------- Main form ---------- */

type EnquiryFormProps = {
  source: "contact" | "quote";
  defaultService?: string;
};

export function EnquiryForm({ source, defaultService = "" }: EnquiryFormProps) {
  const isQuote = source === "quote";
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [honeypot, setHoneypot] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const form = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      source,
      name: "",
      email: "",
      company: "",
      phone: "",
      service: defaultService,
      budget: "",
      timeline: "",
      message: "",
    },
  });

  const { handleSubmit, trigger, setError } = form;
  const lastStep = STEP_NAMES.length - 1;

  // Move focus to the step heading when the step changes (quote form)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  async function goNext() {
    const valid = await trigger(STEP_FIELDS[step], { shouldFocus: true });
    if (valid) setStep((s) => Math.min(s + 1, lastStep));
  }

  async function onSubmit(values: Enquiry) {
    setStatus("submitting");
    setServerError(null);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      } | null;

      if (res.ok && data?.ok) {
        setStatus("success");
        return;
      }

      if (data?.fieldErrors) {
        const keys = Object.keys(data.fieldErrors) as (keyof Enquiry)[];
        for (const key of keys) {
          const message = data.fieldErrors[key]?.[0];
          if (message) setError(key, { message });
        }
        if (isQuote) {
          const target = STEP_FIELDS.findIndex((fields) =>
            fields.some((f) => keys.includes(f)),
          );
          if (target >= 0) setStep(target);
        }
      }

      setServerError(data?.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError(
        "We couldn't reach the server. Please check your connection and try again.",
      );
      setStatus("error");
    }
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isQuote && step < lastStep) {
      void goNext();
      return;
    }
    void handleSubmit(onSubmit)(e);
  }

  if (status === "success") return <SuccessMessage />;

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleFormSubmit} noValidate className="relative space-y-6">
      {/* Honeypot: hidden from people and assistive technology */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      {isQuote && (
        <div>
          <ol aria-label="Progress" className="flex gap-2">
            {STEP_NAMES.map((name, i) => (
              <li
                key={name}
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "h-1.5 flex-1 rounded-full",
                  i <= step ? "bg-electric" : "bg-border",
                )}
              >
                <span className="sr-only">
                  Step {i + 1}: {name}
                  {i < step ? " (completed)" : ""}
                </span>
              </li>
            ))}
          </ol>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-5 text-xl font-bold text-navy outline-none"
          >
            Step {step + 1} of {STEP_NAMES.length}: {STEP_NAMES[step]}
          </h2>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-navy"
        >
          <p>{serverError}</p>
          <p className="mt-1">
            You can also reach us on{" "}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-electric underline"
            >
              WhatsApp
            </a>
            {siteConfig.email && (
              <>
                {" "}
                or by email at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-semibold text-electric underline"
                >
                  {siteConfig.email}
                </a>
              </>
            )}
            .
          </p>
        </div>
      )}

      {isQuote ? (
        <div className="space-y-5">
          {step === 0 && <ProjectFields form={form} />}
          {step === 1 && <MessageField form={form} />}
          {step === 2 && <ContactFields form={form} />}
        </div>
      ) : (
        <div className="space-y-5">
          <ContactFields form={form} />
          <ProjectFields form={form} />
          <MessageField form={form} />
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
        {isQuote && step > 0 && (
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(s - 1, 0))}
            disabled={submitting}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "gap-1",
            )}
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back
          </button>
        )}
        {isQuote && step < lastStep ? (
          <button
            type="button"
            onClick={() => void goNext()}
            className={cn(buttonVariants({ size: "lg" }), "gap-1 sm:ml-auto")}
          >
            Continue
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className={cn(buttonVariants({ size: "lg" }), "gap-2 sm:ml-auto")}
          >
            {submitting && (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
              />
            )}
            {submitting
              ? "Sending…"
              : isQuote
                ? "Submit request"
                : "Send message"}
          </button>
        )}
      </div>
    </form>
  );
}
