export const siteConfig = {
  name: "Hyperstack Software Solution",
  shortName: "Hyperstack",
  tagline: "Building Digital Solutions. Empowering Businesses.",
  description:
    "We combine software engineering, artificial intelligence and intelligent automation to help businesses innovate, operate smarter and grow.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? "",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "2348134525673",
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
} as const;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
