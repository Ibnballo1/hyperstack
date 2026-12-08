import {
  Briefcase,
  Building2,
  GraduationCap,
  Gauge,
  Handshake,
  Hotel,
  Landmark,
  Layers,
  Palette,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Target,
  type LucideIcon,
} from "lucide-react";

export type Principle = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const principles: Principle[] = [
  {
    title: "Built around your business",
    description:
      "We start with the problem you need solved, then choose the technology to fit it.",
    icon: Target,
  },
  {
    title: "Modern and scalable technology",
    description:
      "Current tools and clean architecture, so your system can grow with you.",
    icon: Layers,
  },
  {
    title: "Focus on practical results",
    description:
      "Every feature should make something easier, faster or clearer for your team or customers.",
    icon: Gauge,
  },
  {
    title: "User-centred design",
    description:
      "Interfaces designed to be clear and easy to use on any device.",
    icon: Palette,
  },
  {
    title: "Reliable implementation",
    description:
      "Careful testing and secure engineering practices before anything goes live.",
    icon: ShieldCheck,
  },
  {
    title: "Long-term partnership",
    description:
      "We stay available after launch to support, maintain and improve what we build.",
    icon: Handshake,
  },
];

export type Industry = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const industries: Industry[] = [
  {
    slug: "real-estate",
    title: "Real Estate and Property Management",
    description:
      "Listing portals, property and tenant management, and enquiry automation.",
    icon: Building2,
  },
  {
    slug: "education",
    title: "Education and E-learning",
    description:
      "School management systems, learning platforms and student or parent portals.",
    icon: GraduationCap,
  },
  {
    slug: "retail",
    title: "Retail and E-commerce",
    description:
      "Online stores, inventory and order management, and payment integration.",
    icon: ShoppingBag,
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    description:
      "Client portals, booking systems and automated follow-ups that save admin time.",
    icon: Briefcase,
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    description:
      "Booking and reservation systems, guest enquiry automation and customer apps.",
    icon: Hotel,
  },
  {
    slug: "fintech",
    title: "Financial Technology",
    description:
      "Dashboards, reporting automation and integrations for finance-focused products.",
    icon: Landmark,
  },
  {
    slug: "startups",
    title: "Startups and Technology Companies",
    description:
      "MVPs, SaaS platforms and backend and API work to help new products launch.",
    icon: Rocket,
  },
];

export type ProcessStep = { title: string; description: string };

export const processSteps: ProcessStep[] = [
  {
    title: "Discovery and Consultation",
    description: "We learn your goals, users and constraints.",
  },
  {
    title: "Planning and Strategy",
    description:
      "We define scope, priorities and the right technical approach.",
  },
  {
    title: "Design and Development",
    description: "We design the experience and build it in clear milestones.",
  },
  {
    title: "Testing and Quality Assurance",
    description: "We test across devices and scenarios before launch.",
  },
  {
    title: "Deployment and Launch",
    description: "We take your solution live and check it in production.",
  },
  {
    title: "Support and Continuous Improvement",
    description: "We maintain, monitor and refine it as your needs change.",
  },
];
