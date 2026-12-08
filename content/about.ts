import {
  Award,
  BookOpen,
  Lightbulb,
  Scale,
  ShieldCheck,
  Smile,
  type LucideIcon,
} from "lucide-react";

export const mission =
  "To empower businesses and organisations through accessible, reliable and effective digital solutions.";

export const vision =
  "To become a trusted global technology partner recognised for building innovative digital solutions that create meaningful value.";

export type Value = { title: string; text: string; icon: LucideIcon };

export const values: Value[] = [
  {
    title: "Innovation",
    text: "We look for better ways to solve problems and use new technology where it genuinely helps.",
    icon: Lightbulb,
  },
  {
    title: "Excellence",
    text: "We care about the quality of what we build, from the code to the details of the interface.",
    icon: Award,
  },
  {
    title: "Integrity",
    text: "We are honest about what we can do, what it will take and what we recommend.",
    icon: Scale,
  },
  {
    title: "Reliability",
    text: "We aim to build things that work properly and to do what we say we will do.",
    icon: ShieldCheck,
  },
  {
    title: "Customer satisfaction",
    text: "Our work succeeds when it makes things better for you and the people you serve.",
    icon: Smile,
  },
  {
    title: "Continuous learning",
    text: "Technology changes quickly, so we keep learning and improving how we work.",
    icon: BookOpen,
  },
];

export const approach = [
  {
    title: "Fit the tool to the problem",
    text: "We start with what you need to achieve, then choose technology that suits it, rather than the other way round.",
  },
  {
    title: "Modern, maintainable foundations",
    text: "We build with current, well-supported tools and clean structure so your solution is easier to maintain and extend.",
  },
  {
    title: "Security and privacy in mind",
    text: "Access control, data handling and secret management are planned from the start, not added at the end.",
  },
  {
    title: "Fast and accessible by default",
    text: "Performance and accessibility are treated as part of the build, so more people can use what we create.",
  },
];

export const commitments = [
  "Clear communication about scope, progress and next steps",
  "Honest advice, including when a simpler option will serve you better",
  "Testing across devices and scenarios before anything goes live",
  "Support after launch, so your solution keeps working and improving",
];
