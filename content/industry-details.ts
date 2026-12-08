export type IndustryDetail = {
  slug: string;
  intro: string;
  help: string[];
  serviceSlugs: string[];
  projectSlugs: string[];
  note?: string;
};

export const industryDetails: IndustryDetail[] = [
  {
    slug: "real-estate",
    intro:
      "Property businesses juggle listings, tenants, payments and enquiries. The right software reduces the chasing and keeps the whole portfolio visible.",
    help: [
      "Property and tenant management systems",
      "Rent reminder and late-fee automation",
      "Property listing websites with enquiry forms",
      "Owner and tenant portals",
      "Reporting dashboards",
    ],
    serviceSlugs: [
      "custom-software-development",
      "business-process-automation",
      "website-development",
    ],
    projectSlugs: ["baytcore"],
  },
  {
    slug: "education",
    intro:
      "Schools and colleges need to present their programmes clearly and run daily administration smoothly, for staff, students and parents alike.",
    help: [
      "School management systems",
      "E-learning and course platforms",
      "Student and parent portals",
      "Admissions enquiry automation",
      "Educational websites",
    ],
    serviceSlugs: [
      "custom-software-development",
      "website-development",
      "business-process-automation",
    ],
    projectSlugs: ["osi-college-of-health-technology"],
  },
  {
    slug: "retail",
    intro:
      "Selling online means more than a product page. It takes smooth checkout, reliable payments and organised stock and orders.",
    help: [
      "Online stores and marketplaces",
      "Payment gateway integration",
      "Inventory and order management",
      "Shopping applications",
      "E-commerce automation",
    ],
    serviceSlugs: [
      "ecommerce-solutions",
      "mobile-app-development",
      "business-process-automation",
    ],
    projectSlugs: [],
  },
  {
    slug: "professional-services",
    intro:
      "Firms that sell expertise lose time to admin. Portals, bookings and automated follow-ups give that time back.",
    help: [
      "Client portals",
      "Booking and appointment systems",
      "Automated follow-ups and reminders",
      "CRM and lead management",
      "AI assistants for common client questions",
    ],
    serviceSlugs: [
      "custom-software-development",
      "business-process-automation",
      "ai-solutions",
    ],
    projectSlugs: [],
  },
  {
    slug: "hospitality",
    intro:
      "Guests expect easy booking and quick answers. Digital tools can handle routine enquiries and keep reservations organised.",
    help: [
      "Booking and reservation systems",
      "Guest enquiry automation",
      "Customer-facing mobile apps",
      "Websites with online enquiry and booking",
      "AI assistants for common guest questions",
    ],
    serviceSlugs: [
      "custom-software-development",
      "mobile-app-development",
      "ai-solutions",
    ],
    projectSlugs: [],
  },
  {
    slug: "fintech",
    intro:
      "Finance-focused products need clear interfaces, careful data handling and dependable integrations.",
    help: [
      "Dashboards and reporting automation",
      "Secure web applications",
      "API and third-party integrations",
      "Payment integrations",
      "Document processing",
    ],
    serviceSlugs: [
      "custom-software-development",
      "it-solutions-integrations",
      "ai-solutions",
    ],
    projectSlugs: ["libredebt"],
    note: "We build software. We do not provide financial or regulatory advice, so compliance requirements should be reviewed with qualified advisers.",
  },
  {
    slug: "startups",
    intro:
      "New products need to launch quickly without being built on shaky foundations. We can help you get a first version live and grow from there.",
    help: [
      "MVP web and mobile applications",
      "SaaS platforms",
      "Backend and API development",
      "Landing pages for launch",
      "Technical consulting",
    ],
    serviceSlugs: [
      "custom-software-development",
      "mobile-app-development",
      "it-solutions-integrations",
    ],
    projectSlugs: ["baytcore", "libredebt"],
  },
];
