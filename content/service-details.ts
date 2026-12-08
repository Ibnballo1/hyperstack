export type ServiceDetail = {
  metaTitle: string;
  metaDescription: string;
  overview: string;
  problems: { title: string; text: string }[];
  offerings: string[];
  benefits: { title: string; text: string }[];
  technologies: string[];
  faqs: { q: string; a: string }[];
};

const costFaq = {
  q: "How much will it cost?",
  a: "It depends on scope, features and complexity. Use the quote form to describe what you need and we'll discuss options with you.",
};

const supportFaq = {
  q: "Do you offer support after launch?",
  a: "Yes. Support and continuous improvement is part of how we work, and we can agree on maintenance and updates once your solution is live.",
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "website-development": {
    metaTitle: "Website Design and Development Company",
    metaDescription:
      "Modern, responsive and user-friendly business websites, landing pages, portals and redesigns from Hyperstack Software Solution.",
    overview:
      "A website is often the first impression a business makes. We design and develop modern, responsive and user-friendly websites that present your organisation clearly and make it easy for visitors to take the next step.",
    problems: [
      {
        title: "An outdated or hard-to-use website",
        text: "Visitors leave when pages are slow, confusing or broken on a phone.",
      },
      {
        title: "No clear route to an enquiry",
        text: "A site can look fine yet give visitors no obvious way to contact you or buy.",
      },
      {
        title: "Content that is hard to update",
        text: "Changes shouldn't need a developer every time a service or price changes.",
      },
    ],
    offerings: [
      "Corporate and business websites",
      "Landing pages",
      "Portfolio websites",
      "Educational websites",
      "Membership websites",
      "Customer portals",
      "Website redesign and optimisation",
    ],
    benefits: [
      {
        title: "Works on every device",
        text: "Layouts designed to read and work well on phones, tablets and desktops.",
      },
      {
        title: "Built to be found",
        text: "Clean structure and metadata that give search engines a clear picture of your pages.",
      },
      {
        title: "Fast and accessible",
        text: "Performance and accessibility are part of the build, not an afterthought.",
      },
      {
        title: "Easy to grow",
        text: "A maintainable structure so new pages and sections can be added later.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
    ],
    faqs: [
      {
        q: "Can you redesign my existing website?",
        a: "Yes. We can review your current site, keep what works and rebuild what doesn't, including improving speed and mobile experience.",
      },
      {
        q: "Will my website work on mobile phones?",
        a: "Yes. Every site we build is responsive and tested on common phone, tablet and desktop sizes.",
      },
      costFaq,
      supportFaq,
    ],
  },

  "custom-software-development": {
    metaTitle: "Custom Software Development Company",
    metaDescription:
      "Tailored business software: management systems, CRM, ERP, inventory, booking systems, SaaS platforms and dashboards.",
    overview:
      "Off-the-shelf tools don't always fit the way your organisation works. We develop tailored software that addresses your specific requirements, from internal systems to customer-facing platforms.",
    problems: [
      {
        title: "Tools that don't fit your process",
        text: "Teams end up adapting their work to the software instead of the other way round.",
      },
      {
        title: "Data scattered across spreadsheets",
        text: "Information in many places makes reporting slow and mistakes more likely.",
      },
      {
        title: "Software that can't grow with you",
        text: "Systems that work at small scale can struggle as a business expands.",
      },
    ],
    offerings: [
      "Business management systems",
      "Customer relationship management (CRM)",
      "Enterprise resource planning (ERP)",
      "Inventory management systems",
      "School management systems",
      "Booking and appointment systems",
      "SaaS platforms",
      "Custom dashboards and web applications",
    ],
    benefits: [
      {
        title: "Built around your workflow",
        text: "Features and screens shaped by how your team actually works.",
      },
      {
        title: "One source of truth",
        text: "Keep your data and reports in one organised system.",
      },
      {
        title: "Scalable foundations",
        text: "Clean architecture so features can be added as needs change.",
      },
      {
        title: "Secure by design",
        text: "Authentication, access control and data handling planned from the start.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Supabase",
      "PostgreSQL",
    ],
    faqs: [
      {
        q: "How do you decide what to build first?",
        a: "During discovery and planning we agree priorities with you, often starting with a focused first version and expanding from there.",
      },
      {
        q: "Can the software connect to tools we already use?",
        a: "In many cases, yes. We can integrate with other systems through their APIs where those are available.",
      },
      costFaq,
      supportFaq,
    ],
  },

  "mobile-app-development": {
    metaTitle: "Mobile App Development Company",
    metaDescription:
      "Android, iOS and cross-platform mobile apps with backend development and API integrations, from Hyperstack Software Solution.",
    overview:
      "We develop mobile applications that give your customers or team a useful, easy experience on their phones, together with the backend services and integrations behind them.",
    problems: [
      {
        title: "Customers expect mobile-first experiences",
        text: "Many people interact with businesses mainly through their phones.",
      },
      {
        title: "Separate apps for each platform are costly",
        text: "Building and maintaining Android and iOS apps independently can double the effort.",
      },
      {
        title: "Apps that can't connect to your systems",
        text: "A mobile app needs a reliable backend and integrations to be genuinely useful.",
      },
    ],
    offerings: [
      "Android applications",
      "iOS applications",
      "Cross-platform mobile applications",
      "Business applications",
      "Customer-facing applications",
      "Mobile application backend development",
      "API integrations",
    ],
    benefits: [
      {
        title: "Clear, simple interfaces",
        text: "Designs focused on the few actions your users actually need.",
      },
      {
        title: "Reach more users",
        text: "Cross-platform options let one product serve both Android and iOS users.",
      },
      {
        title: "Connected to your business",
        text: "Backend and API work so the app uses your real data.",
      },
      {
        title: "Planned for updates",
        text: "A structure that makes future releases and improvements easier.",
      },
    ],
    technologies: [
      "Android",
      "iOS",
      "Cross-platform development",
      "REST APIs",
      "Backend services",
      "React Native",
    ],
    faqs: [
      {
        q: "Should I build for Android, iOS or both?",
        a: "It depends on who your users are and your budget. We'll talk through the options with you and recommend a sensible starting point.",
      },
      {
        q: "Do you handle the backend as well as the app?",
        a: "Yes. Backend development and API integration are part of what we offer for mobile projects.",
      },
      costFaq,
      supportFaq,
    ],
  },

  "business-process-automation": {
    metaTitle: "Business Process Automation Services",
    metaDescription:
      "Reduce repetitive manual work with workflow, lead, follow-up, reporting and CRM automation, plus third-party integrations.",
    overview:
      "Repetitive manual tasks take time your team could spend elsewhere. We help businesses reduce that work through intelligent workflow automation that connects the tools you already use.",
    problems: [
      {
        title: "Manual, repetitive tasks",
        text: "Copying data between tools and sending routine messages by hand adds up quickly.",
      },
      {
        title: "Leads that slip through the cracks",
        text: "Without a consistent follow-up process, enquiries can be missed or answered late.",
      },
      {
        title: "Slow, manual reporting",
        text: "Assembling reports by hand takes time and can introduce errors.",
      },
    ],
    offerings: [
      "Business workflow automation",
      "Lead management automation",
      "Customer follow-up automation",
      "Email and notification automation",
      "CRM automation",
      "Reporting automation",
      "Third-party application integrations",
      "Operational process optimisation",
    ],
    benefits: [
      {
        title: "Less repetitive work",
        text: "Routine steps handled automatically so your team can focus on higher-value tasks.",
      },
      {
        title: "More consistent follow-up",
        text: "Messages and reminders go out the same way every time.",
      },
      {
        title: "Fewer manual errors",
        text: "Moving data automatically reduces copy-and-paste mistakes.",
      },
      {
        title: "Clearer visibility",
        text: "Automated reports keep you informed without extra effort.",
      },
    ],
    technologies: [
      "Workflow automation",
      "API integrations",
      "Email and notification services",
      "CRM integrations",
      "Reporting dashboards",
    ],
    faqs: [
      {
        q: "Which processes are good candidates for automation?",
        a: "Tasks that are repetitive, rule-based and done often, such as lead capture, follow-up emails, notifications and routine reports.",
      },
      {
        q: "Do I need to replace my current tools?",
        a: "Usually not. Automation is often about connecting the tools you already use so they work together.",
      },
      costFaq,
      supportFaq,
    ],
  },

  "ai-solutions": {
    metaTitle: "AI Solutions for Businesses",
    metaDescription:
      "Practical AI for business: customer support assistants, chatbots, lead qualification, document processing and knowledge assistants.",
    overview:
      "We integrate practical AI capabilities into business operations and digital products, focusing on use cases that save time or improve customer experience rather than AI for its own sake.",
    problems: [
      {
        title: "Repetitive customer questions",
        text: "Support teams answer the same questions again and again.",
      },
      {
        title: "Information that is hard to find",
        text: "Staff lose time searching documents and internal knowledge.",
      },
      {
        title: "Unqualified leads taking up time",
        text: "Sales teams spend effort on enquiries that were never a fit.",
      },
    ],
    offerings: [
      "AI-powered customer support assistants",
      "AI chatbots",
      "AI business assistants",
      "AI-powered lead qualification",
      "Document processing",
      "Knowledge assistants",
      "AI integrations",
      "Custom AI-powered applications",
    ],
    benefits: [
      {
        title: "Practical, focused use cases",
        text: "We start with a specific problem and check that AI is the right tool for it.",
      },
      {
        title: "Built into your workflow",
        text: "Assistants connect to your website, CRM or internal systems, rather than sitting on their own.",
      },
      {
        title: "Faster routine work",
        text: "Common questions and document tasks handled more quickly.",
      },
      {
        title: "Human oversight where it matters",
        text: "We design hand-offs so people stay in charge of important decisions.",
      },
    ],
    technologies: [
      "Large language model APIs",
      "Chat interfaces",
      "Document processing",
      "Workflow integrations",
    ],
    faqs: [
      {
        q: "Will an AI assistant replace my team?",
        a: "No. The aim is to handle routine questions and tasks so your team can focus on work that needs people.",
      },
      {
        q: "How do you handle sensitive data?",
        a: "During planning we agree what data an assistant needs and limit its access accordingly. For regulated data we recommend reviewing your legal and compliance requirements.",
      },
      {
        q: "Can AI be added to a system I already have?",
        a: "In many cases, yes. We can integrate AI capabilities into existing websites and applications.",
      },
      costFaq,
    ],
  },

  "ecommerce-solutions": {
    metaTitle: "E-commerce Development Company",
    metaDescription:
      "Online stores, multi-vendor marketplaces, payment gateway integration and inventory and order management from Hyperstack.",
    overview:
      "We develop digital commerce solutions that help businesses sell products and services online, from a simple online store to a multi-vendor marketplace.",
    problems: [
      {
        title: "Selling only offline or by chat",
        text: "Taking orders by message makes growth, tracking and payments harder.",
      },
      {
        title: "Checkout friction",
        text: "A confusing checkout or limited payment options can lose a sale.",
      },
      {
        title: "Stock and order tracking by hand",
        text: "Managing inventory in spreadsheets leads to mistakes as volumes grow.",
      },
    ],
    offerings: [
      "E-commerce websites",
      "Online stores",
      "Multi-vendor marketplaces",
      "Payment gateway integration",
      "Inventory and order management",
      "Shopping applications",
      "E-commerce automation",
    ],
    benefits: [
      {
        title: "A smooth buying journey",
        text: "Clear product pages and a straightforward checkout.",
      },
      {
        title: "Payments that fit your market",
        text: "Integration with payment gateways suited to where your customers are.",
      },
      {
        title: "Organised operations",
        text: "Inventory and orders managed in one place.",
      },
      {
        title: "Room to grow",
        text: "A foundation that can add products, vendors and features over time.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Payment gateway APIs",
      "Supabase",
    ],
    faqs: [
      {
        q: "Can you integrate local and international payment gateways?",
        a: "We can integrate payment gateways that offer developer APIs. Tell us where your customers are and we'll discuss suitable options.",
      },
      {
        q: "Can you build a marketplace with multiple vendors?",
        a: "Yes. Multi-vendor marketplaces are part of our e-commerce offering.",
      },
      costFaq,
      supportFaq,
    ],
  },

  "it-solutions-integrations": {
    metaTitle: "IT Solutions and System Integration",
    metaDescription:
      "API development, system integrations, backend and database work, website maintenance and technical consulting.",
    overview:
      "We provide technical services that help businesses connect, maintain and improve their digital infrastructure, from building APIs to keeping your website running well.",
    problems: [
      {
        title: "Systems that don't talk to each other",
        text: "Disconnected tools force people to move information by hand.",
      },
      {
        title: "Aging or slow applications",
        text: "Performance and reliability problems build up over time.",
      },
      {
        title: "No technical guidance",
        text: "Many organisations need a trusted advisor for technology decisions.",
      },
    ],
    offerings: [
      "API development",
      "Third-party integrations",
      "Backend development",
      "Database solutions",
      "System integrations",
      "Website maintenance",
      "Technical consulting",
      "Application optimisation",
    ],
    benefits: [
      {
        title: "Connected systems",
        text: "Data flows between your tools without manual re-entry.",
      },
      {
        title: "Better performance",
        text: "Optimisation work to make applications faster and more reliable.",
      },
      {
        title: "Ongoing care",
        text: "Maintenance keeps your website and applications updated and working.",
      },
      {
        title: "Clear technical advice",
        text: "Straightforward guidance so you can make informed decisions.",
      },
    ],
    technologies: [
      "REST APIs",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
    ],
    faqs: [
      {
        q: "Can you maintain a website you didn't build?",
        a: "Often, yes. We'd start by reviewing the site and its hosting to understand what's involved.",
      },
      {
        q: "What does technical consulting involve?",
        a: "We review your goals and current setup, then recommend practical options and next steps.",
      },
      costFaq,
      supportFaq,
    ],
  },
};
