import {
  Bot,
  Code,
  Globe,
  Plug,
  ShoppingCart,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Design and Development",
    short:
      "Modern, responsive websites, from corporate sites and landing pages to customer portals.",
    icon: Globe,
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    short:
      "Tailored business software, from management systems and dashboards to SaaS platforms.",
    icon: Code,
  },
  {
    slug: "mobile-app-development",
    title: "Mobile Application Development",
    short:
      "Android, iOS and cross-platform apps, with the backend and API integrations behind them.",
    icon: Smartphone,
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    short:
      "Intelligent workflows that reduce repetitive manual work across leads, follow-ups and reporting.",
    icon: Workflow,
  },
  {
    slug: "ai-solutions",
    title: "Artificial Intelligence Solutions",
    short:
      "Practical AI, including chatbots, business assistants and document processing, built into your operations.",
    icon: Bot,
  },
  {
    slug: "ecommerce-solutions",
    title: "E-commerce Solutions",
    short:
      "Online stores and marketplaces with payments, inventory and order management.",
    icon: ShoppingCart,
  },
  {
    slug: "it-solutions-integrations",
    title: "IT Solutions and Integrations",
    short:
      "APIs, integrations, backend and database work, plus maintenance and technical consulting.",
    icon: Plug,
  },
];
