import { z } from "zod";
import {
  budgetOptions,
  serviceOptions,
  timelineOptions,
} from "@/lib/enquiry-options";

const serviceValues = serviceOptions.map((o) => o.value);
const budgetValues = budgetOptions.map((o) => o.value);
const timelineValues = timelineOptions.map((o) => o.value);

export const enquirySchema = z.object({
  source: z.enum(["contact", "quote"]),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .max(200, "Email is too long")
    .pipe(z.email("Please enter a valid email address")),
  company: z.string().trim().max(150, "Company name is too long"),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long")
    .refine(
      (v) => v === "" || /^\+?[\d\s()-]{7,20}$/.test(v),
      "Please enter a valid phone number",
    ),
  service: z
    .string()
    .refine((v) => serviceValues.includes(v), "Please choose a service"),
  budget: z
    .string()
    .refine((v) => v === "" || budgetValues.includes(v), "Invalid budget"),
  timeline: z
    .string()
    .refine((v) => v === "" || timelineValues.includes(v), "Invalid timeline"),
  message: z
    .string()
    .trim()
    .min(20, "Please describe your project in at least 20 characters")
    .max(3000, "Please keep your message under 3,000 characters"),
});

export type Enquiry = z.infer<typeof enquirySchema>;
