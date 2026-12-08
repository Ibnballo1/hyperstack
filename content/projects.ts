export type ProjectKind = "client" | "personal" | "demo";
export type ProjectStatus = "live" | "in-production";

export type Project = {
  slug: string;
  title: string;
  category: string;
  kind: ProjectKind;
  status: ProjectStatus;
  featured: boolean;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  liveUrl?: string;
};

export const kindLabels: Record<ProjectKind, string> = {
  client: "Client project",
  personal: "Personal project",
  demo: "Demo project",
};

export const kindNotes: Record<ProjectKind, string> = {
  client: "Built by Hyperstack for a client.",
  personal: "Developed independently by Hyperstack.",
  demo: "A demonstration project developed internally to show our capabilities.",
};

export const statusLabels: Record<ProjectStatus, string> = {
  live: "Live",
  "in-production": "In production",
};

const defaultStack = ["Next.js", "React", "TypeScript", "Tailwind CSS"];

export const projects: Project[] = [
  {
    slug: "baytcore",
    title: "BaytCore",
    category: "Property Management Platform",
    kind: "personal",
    status: "live",
    featured: true,
    summary:
      "Rent collection and portfolio software for landlords and property managers, with automated SMS reminders and late-fee tracking.",
    problem:
      "Chasing tenants for rent and calculating late fees by hand takes time and slows down cash flow.",
    solution:
      "BaytCore automates rent reminders, tracks late fees automatically and gives a real-time view of the whole property portfolio.",
    features: [
      "Automated SMS rent reminders",
      "Automatic late-fee tracking",
      "Real-time view of the entire property portfolio",
      "Built to manage more units with less manual effort",
    ],
    stack: defaultStack,
    liveUrl: "https://baytcore.com",
  },
  {
    slug: "libredebt",
    title: "LibreDebt",
    category: "Personal Finance Web App",
    kind: "personal",
    status: "live",
    featured: true,
    summary:
      "A debt management app that helps people track every debt, record every payment and follow a clear payoff plan.",
    problem:
      "Managing several debts across different lenders makes it easy to lose track of what is owed and what to pay next.",
    solution:
      "LibreDebt gives one place to list each debt, log every payment and follow a structured payoff plan, so progress stays visible.",
    features: [
      "Track multiple debts in one place",
      "Record each payment against the right debt",
      "Follow a clear, structured payoff plan",
      "See progress toward becoming debt-free",
    ],
    stack: defaultStack,
    liveUrl: "https://libredebt.com",
  },
  {
    slug: "osi-college-of-health-technology",
    title: "Osi College of Health Technology",
    category: "Education Website",
    kind: "client",
    status: "live",
    featured: true,
    summary:
      "A website for a health technology college in Osi, Kwara State, presenting the college and its programmes to prospective students.",
    problem:
      "A college needs a credible online presence so prospective students and parents can find clear information about what it offers.",
    solution:
      "A clear, mobile-friendly website that presents the college and its programmes and makes it easy to get in touch.",
    features: [
      "Clear presentation of the college and its programmes",
      "Information for prospective students",
      "Responsive layout for phones, tablets and desktops",
      "Easy ways to get in touch",
    ],
    stack: defaultStack,
    liveUrl: "https://osichtomumu.edu.ng",
  },
  {
    slug: "dawahtube",
    title: "DawahTube",
    category: "Content Platform",
    kind: "personal",
    status: "in-production",
    featured: false,
    summary:
      "An Islamic knowledge platform bringing together lectures, articles, books and daily reminders from trusted scholars.",
    problem:
      "Reliable Islamic content is spread across many places, which makes it hard to find material grounded in the Qur'an and Sunnah.",
    solution:
      "One organised platform for lectures, articles, books and daily reminders, with Arabic and English text.",
    features: [
      "Lectures, articles and books in one place",
      "Daily reminders",
      "Content presented upon the Qur'an and Sunnah",
      "Arabic and English text support",
    ],
    stack: defaultStack,
    liveUrl: "https://dawahtube.vercel.app",
  },
  {
    slug: "bash-feeq-ventures",
    title: "Bash-Feeq Ventures",
    category: "Business Website",
    kind: "client",
    status: "live",
    featured: false,
    summary:
      "A business website for a company offering facility management and pest control services.",
    problem:
      "A service company needs a professional website so potential customers can understand its services and contact it.",
    solution:
      "A clean, responsive website that presents each service clearly and gives customers a direct way to enquire.",
    features: [
      "Clear presentation of facility management and pest control services",
      "Responsive design for phones and desktops",
      "Straightforward enquiry and contact options",
    ],
    stack: defaultStack,
    liveUrl: "https://bash-feeq.com",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
