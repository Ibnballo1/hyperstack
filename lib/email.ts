import { Resend } from "resend";
import {
  budgetOptions,
  labelFor,
  serviceOptions,
  timelineOptions,
} from "@/lib/enquiry-options";
import { siteConfig, whatsappLink } from "@/lib/site";
import type { Enquiry } from "@/lib/validation";

const TEST_SENDER_DOMAIN = "@resend.dev";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Prevents header injection through line breaks in user input
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function row(label: string, value: string): string {
  if (!value) return "";
  return `<tr>
    <td style="padding:8px 12px;font-weight:600;color:#101D35;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td>
    <td style="padding:8px 12px;color:#334155">${escapeHtml(value).replace(/\n/g, "<br>")}</td>
  </tr>`;
}

function wrap(title: string, body: string): string {
  return `<div style="background:#F1F5F9;padding:24px;font-family:Arial,Helvetica,sans-serif">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:8px;overflow:hidden">
      <div style="background:#101D35;color:#FFFFFF;padding:20px 24px;font-size:18px;font-weight:700">${escapeHtml(title)}</div>
      <div style="padding:24px;color:#334155;font-size:15px;line-height:1.6">${body}</div>
    </div>
  </div>`;
}

export async function sendEnquiryEmails(data: Enquiry): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Hyperstack <onboarding@resend.dev>";

  if (!to) {
    throw new Error("CONTACT_TO_EMAIL is not configured");
  }

  const isQuote = data.source === "quote";
  const service = labelFor(serviceOptions, data.service);
  const budget = labelFor(budgetOptions, data.budget);
  const timeline = labelFor(timelineOptions, data.timeline);

  const details = [
    row("Name", data.name),
    row("Email", data.email),
    row("Company", data.company),
    row("Phone", data.phone),
    row("Service", service),
    row("Budget", budget),
    row("Timeline", timeline),
    row("Message", data.message),
  ].join("");

  const notificationSubject = singleLine(
    `New ${isQuote ? "quote request" : "enquiry"} from ${data.name}`,
  );

  const notificationText = [
    isQuote ? "Quote request" : "Contact enquiry",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    ...(data.company ? [`Company: ${data.company}`] : []),
    ...(data.phone ? [`Phone: ${data.phone}`] : []),
    `Service: ${service}`,
    ...(budget ? [`Budget: ${budget}`] : []),
    ...(timeline ? [`Timeline: ${timeline}`] : []),
    "",
    data.message,
  ].join("\n");

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("RESEND_API_KEY is not configured");
    }
    console.warn(
      "[enquiry] RESEND_API_KEY not set. Email not sent. Enquiry content:\n" +
        notificationText,
    );
    return;
  }

  const resend = new Resend(apiKey);

  // 1. Notification to the business. If this fails, the request fails.
  const notification = await resend.emails.send({
    from,
    to: [to],
    replyTo: data.email,
    subject: notificationSubject,
    html: wrap(
      isQuote ? "New quote request" : "New website enquiry",
      `<table style="width:100%;border-collapse:collapse">${details}</table>`,
    ),
    text: notificationText,
  });

  if (notification.error) {
    throw new Error(
      `Resend notification failed: ${notification.error.message}`,
    );
  }

  // 2. Acknowledgement to the customer. Failure here is logged, not fatal.
  const usingTestSender = from.toLowerCase().includes(TEST_SENDER_DOMAIN);
  const canAcknowledge =
    !usingTestSender || data.email.toLowerCase() === to.toLowerCase();

  if (!canAcknowledge) {
    console.warn(
      "[enquiry] Test sender in use: acknowledgement skipped. Verify a domain in Resend to email customers.",
    );
    return;
  }

  const replyTo = siteConfig.email || to;
  const firstName = data.name.split(" ")[0];
  const wa = whatsappLink(
    `Hello ${siteConfig.shortName}, I just sent an enquiry through your website.`,
  );

  const acknowledgement = await resend.emails.send({
    from,
    to: [data.email],
    replyTo,
    subject: `We received your ${isQuote ? "quote request" : "message"}`,
    html: wrap(
      "Thank you for contacting Hyperstack",
      `<p>Hello ${escapeHtml(firstName)},</p>
       <p>Thank you for getting in touch. We have received your ${isQuote ? "quote request" : "message"} and will review the details you sent.</p>
       <p style="margin-top:20px;font-weight:600;color:#101D35">A copy of what you sent</p>
       <table style="width:100%;border-collapse:collapse">${details}</table>
       <p style="margin-top:20px">If you need to add anything, simply reply to this email or message us on <a href="${escapeHtml(wa)}" style="color:#2563EB">WhatsApp</a>.</p>
       <p>Kind regards,<br>${escapeHtml(siteConfig.name)}</p>`,
    ),
    text: `Hello ${firstName},\n\nThank you for getting in touch. We have received your ${isQuote ? "quote request" : "message"} and will review the details you sent.\n\nIf you need to add anything, reply to this email or message us on WhatsApp: ${wa}\n\nKind regards,\n${siteConfig.name}`,
  });

  if (acknowledgement.error) {
    console.error(
      "[enquiry] Acknowledgement failed:",
      acknowledgement.error.message,
    );
  }
}
