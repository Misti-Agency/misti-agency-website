export interface ServicePillar {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  icon: "Gamepad2" | "Globe" | "Cpu" | "Smartphone" | "Bot" | "Palette" | "TrendingUp";
  subServices: string[];
  features: string[];
  benefits: string[];
  process: { step: string; title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "game-development",
    name: "Game Development",
    shortDescription:
      "2D, 3D, Android, browser, and custom games engineered for smooth gameplay and retention.",
    description:
      "From core mechanics and 3D environments to mobile optimization and monetization integration, we build reliable, high-FPS games for Android, web browsers, and custom platforms.",
    icon: "Gamepad2",
    subServices: [
      "2D Game Development",
      "3D Game Development",
      "Android Games",
      "Browser Games",
      "Custom Game Development",
      "Game UI/UX",
    ],
    features: [
      "Optimized 60 FPS mobile and browser rendering",
      "Responsive touch, pinch-to-zoom, and controller inputs",
      "Cloud save, leaderboards, and analytics integration",
      "Ad monetization (AdMob) and in-app purchase architecture",
      "Clean, intuitive Game UI/UX and onboarding flows",
    ],
    benefits: [
      "Lower crash rates across low- and high-end Android devices",
      "Scalable game architecture ready for maps, levels, and live updates",
      "Built for Google Play Store policy and performance readiness",
    ],
    process: [
      { step: "01", title: "Game Design & Mechanics", detail: "Core loop, economy balance, art direction, and technical specification." },
      { step: "02", title: "Playable Prototype", detail: "Rapid interactive build to validate controls, physics, and feel." },
      { step: "03", title: "Full Production & UI/UX", detail: "Environment assets, progression systems, audio, and responsive HUD." },
      { step: "04", title: "QA Testing & Store Launch", detail: "Device profiling, bug fixing, and release packaging." },
    ],
    faqs: [
      {
        question: "Can you build both browser-based and Android APK/AAB games?",
        answer: "Yes. We build native-ready Android packages (APK/AAB) as well as lightweight HTML5/WebGL browser games.",
      },
      {
        question: "Do you integrate analytics and monetization cleanly?",
        answer: "Yes. We configure rewarded/interstitial ad workflows, analytics events, and server-backed progression systems.",
      },
    ],
  },
  {
    slug: "website-development",
    name: "Website Development",
    shortDescription:
      "Corporate websites, e-commerce stores, landing pages, and full-stack web applications.",
    description:
      "We engineer fast, secure, SEO-structured websites and web applications tailored for Indian and international businesses using modern full-stack frameworks.",
    icon: "Globe",
    subServices: [
      "Business Websites",
      "Corporate Websites",
      "E-commerce Websites",
      "Portfolio Websites",
      "Landing Pages",
      "Web Applications",
      "Custom Website Development",
    ],
    features: [
      "Mobile-first responsive architecture and Core Web Vitals optimization",
      "Technical SEO foundation (metadata, sitemaps, schema, clean URLs)",
      "Secure CMS and admin panels so your team updates content without code",
      "Payment gateway integration (Razorpay and international providers)",
      "Role-based access control and database-backed dashboards",
    ],
    benefits: [
      "Faster page loads that improve search visibility and conversions",
      "Enterprise-grade code structure designed for future feature expansion",
      "Full ownership of source code, domain, and cloud deployment",
    ],
    process: [
      { step: "01", title: "Discovery & Architecture", detail: "Sitemap, user flows, database schema, and conversion goals." },
      { step: "02", title: "UI/UX System", detail: "Clean corporate layouts aligned with your brand identity." },
      { step: "03", title: "Full-Stack Engineering", detail: "Frontend, secure backend APIs, database, and integrations." },
      { step: "04", title: "Security QA & Deployment", detail: "Performance testing, SSL setup, SEO checks, and production launch." },
    ],
    faqs: [
      {
        question: "Will I be able to edit pricing, blogs, or portfolio items myself?",
        answer: "Yes. Every dynamic website we deliver includes a clean Admin Dashboard so you never have to edit source code for routine updates.",
      },
      {
        question: "Are your websites optimized for Google Search?",
        answer: "Yes. We implement semantic HTML, dynamic metadata, Open Graph tags, XML sitemaps, canonical URLs, and structured data.",
      },
    ],
  },
  {
    slug: "software-development",
    name: "Software Development",
    shortDescription:
      "Custom business software, management systems, automation tools, and enterprise solutions.",
    description:
      "Replace error-prone spreadsheets and fragmented tools with reliable, custom-built business software tailored precisely to your internal operations.",
    icon: "Cpu",
    subServices: [
      "Custom Business Software",
      "Management Systems",
      "Automation Software",
      "Desktop Applications",
      "Enterprise Software Solutions",
    ],
    features: [
      "Custom ERP, CRM, inventory, billing, and staff management modules",
      "Multi-role permissions and comprehensive audit trails",
      "Automated reporting, PDF invoice generation, and data exports",
      "Secure relational database architecture with backup strategies",
      "API integrations with third-party accounting, messaging, and payment tools",
    ],
    benefits: [
      "Eliminates repetitive manual work and operational bottlenecks",
      "Centralizes business data with strict role-based security",
      "Scales smoothly as your team, branches, and transaction volume grow",
    ],
    process: [
      { step: "01", title: "Workflow Audit", detail: "Mapping your existing operational bottlenecks and data requirements." },
      { step: "02", title: "System Architecture", detail: "Designing relational schemas, security boundaries, and APIs." },
      { step: "03", title: "Iterative Development", detail: "Milestone-based builds with live staging reviews." },
      { step: "04", title: "Rollout & Training", detail: "Data migration, staff onboarding, documentation, and support." },
    ],
    faqs: [
      {
        question: "Can custom software work across multiple branches or staff roles?",
        answer: "Yes. We implement granular role-based access control so admins, managers, and staff only see what they are authorized to access.",
      },
    ],
  },
  {
    slug: "app-development",
    name: "App Development",
    shortDescription:
      "Android, business, utility, and custom mobile applications built for reliability.",
    description:
      "We build responsive, secure Android and cross-platform mobile applications with real-time backend synchronization, clean navigation, and Play Store compliance.",
    icon: "Smartphone",
    subServices: [
      "Android Applications",
      "Business Applications",
      "Utility Applications",
      "Custom Mobile Applications",
    ],
    features: [
      "Clean, responsive mobile interfaces with smooth navigation",
      "Real-time cloud databases, authentication, and push notifications",
      "Offline-ready caching and graceful error handling",
      "Secure API communication and encrypted local storage",
      "End-to-end Google Play Console build and release readiness",
    ],
    benefits: [
      "Direct engagement with customers on their primary mobile devices",
      "Fast startup times and low battery/memory footprint",
      "Maintainable codebase structured for future iOS or web expansion",
    ],
    process: [
      { step: "01", title: "Product Scoping", detail: "Defining core user journeys, permissions, and backend APIs." },
      { step: "02", title: "Mobile UI/UX", detail: "Ergonomic layouts tested for one-handed usability." },
      { step: "03", title: "App & Backend Build", detail: "Client application, cloud database, and automated CI builds." },
      { step: "04", title: "Testing & Publishing", detail: "Device compatibility checks and Play Store submission support." },
    ],
    faqs: [
      {
        question: "Do you handle backend databases and admin panels for mobile apps?",
        answer: "Yes. We build both the mobile app and its cloud backend/admin dashboard as a unified, secure system.",
      },
    ],
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    shortDescription:
      "AI-powered apps, intelligent chatbots, workflow automation, and custom AI tools.",
    description:
      "We integrate practical, production-tested AI and workflow automation into your products and business processes—focused on real time savings and accuracy.",
    icon: "Bot",
    subServices: [
      "AI-Powered Applications",
      "AI Chatbots",
      "Workflow Automation",
      "AI Integrations",
      "Custom AI Tools",
    ],
    features: [
      "Context-aware customer support and lead qualification chatbots",
      "Automated document, inquiry, and data-processing pipelines",
      "LLM API integration with strict guardrails and cost controls",
      "Custom internal AI assistants connected to your knowledge base",
      "Webhook-driven multi-app workflow orchestration",
    ],
    benefits: [
      "24/7 instant response capability for global customers",
      "Significant reduction in repetitive manual support and data entry",
      "Controlled API usage with transparent monitoring",
    ],
    process: [
      { step: "01", title: "Use-Case Evaluation", detail: "Identifying high-ROI tasks suited for AI or deterministic automation." },
      { step: "02", title: "Prompt & Pipeline Design", detail: "Building structured outputs, validation, and fallback logic." },
      { step: "03", title: "Integration & Safety", detail: "Connecting APIs with rate limits, privacy checks, and logging." },
      { step: "04", title: "Monitoring & Tuning", detail: "Tracking accuracy, latency, and token efficiency in production." },
    ],
    faqs: [
      {
        question: "Can AI chatbots be connected to our existing website or WhatsApp workflow?",
        answer: "Yes. We design modular AI services that integrate with web widgets, internal dashboards, and webhook-based communication channels.",
      },
    ],
  },
  {
    slug: "design-branding",
    name: "Design & Branding",
    shortDescription:
      "UI/UX design, brand identity systems, logos, graphics, and social media creatives.",
    description:
      "We craft cohesive visual identities and product interfaces that communicate credibility, clarity, and international quality across every customer touchpoint.",
    icon: "Palette",
    subServices: [
      "UI/UX Design",
      "Logo Design",
      "Brand Identity",
      "Graphic Design",
      "Social Media Creatives",
    ],
    features: [
      "Interactive wireframes, design systems, and reusable UI component kits",
      "Corporate logo marks, typography scales, and color specifications",
      "High-conversion landing page and SaaS dashboard layouts",
      "Consistent social media templates and marketing campaign visuals",
      "Developer-ready design handoff with exact spacing and tokens",
    ],
    benefits: [
      "Builds immediate trust with enterprise clients and investors",
      "Speeds up software development through consistent design tokens",
      "Creates unmistakable brand recall across web, mobile, and social",
    ],
    process: [
      { step: "01", title: "Brand Discovery", detail: "Understanding market positioning, audience, and tone." },
      { step: "02", title: "Concept Direction", detail: "Visual exploration, typography, and structural layout options." },
      { step: "03", title: "System Refinement", detail: "Polishing every state, responsive breakpoint, and asset." },
      { step: "04", title: "Final Asset Delivery", detail: "Source vectors, guidelines, and production-ready exports." },
    ],
    faqs: [
      {
        question: "Do we receive editable source files and brand guidelines?",
        answer: "Yes. Every branding and UI/UX project includes organized source files, export kits, and a clear usage guide.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    shortDescription:
      "Social media management, content creation, brand development, and digital growth.",
    description:
      "Structured digital growth strategies that pair clear messaging, consistent content systems, and measurable analytics to expand your audience and lead pipeline.",
    icon: "TrendingUp",
    subServices: [
      "Social Media Management",
      "Digital Marketing",
      "Content Creation",
      "Brand Development",
      "Digital Growth Solutions",
    ],
    features: [
      "Monthly content calendars aligned with product launches and seasons",
      "Platform-tailored short-form video, carousel, and brand assets",
      "SEO content planning and organic reach optimization",
      "Campaign tracking, analytics setup, and clear performance reporting",
      "Conversion-focused funnel alignment with your website landing pages",
    ],
    benefits: [
      "Consistent professional brand presence without managing multiple freelancers",
      "Measurable lead and traffic growth backed by real analytics",
      "Unified alignment between your website, brand design, and marketing",
    ],
    process: [
      { step: "01", title: "Channel Audit", detail: "Reviewing current presence, competitors, and target audience." },
      { step: "02", title: "Growth Strategy", detail: "Defining content pillars, publishing cadence, and KPIs." },
      { step: "03", title: "Production & Publishing", detail: "Creating high-clarity creatives, copy, and scheduled rollouts." },
      { step: "04", title: "Analytics & Optimization", detail: "Reviewing real performance metrics to refine upcoming cycles." },
    ],
    faqs: [
      {
        question: "Do you provide transparent performance tracking?",
        answer: "Yes. We configure clean analytics tracking and share straightforward reports focused on reach, engagement, and qualified inquiries.",
      },
    ],
  },
];

export const GENERAL_FAQS = [
  {
    question: "Where is MISTI AGENCY based, and do you work with international clients?",
    answer:
      "We serve businesses across India as well as international clients worldwide, with structured remote communication, clear milestone tracking, and transparent documentation.",
  },
  {
    question: "How does project pricing and payment work?",
    answer:
      "We offer both structured service plans and custom project quotations based on scope. Payments in India are processed securely via Razorpay (UPI, Cards, Net Banking, Wallets) with digital invoices, and every order is verified server-side.",
  },
  {
    question: "Can I track my project progress after starting with MISTI AGENCY?",
    answer:
      "Yes. Clients receive access to our secure Client Dashboard to monitor project status, milestones, orders, payments, digital invoices, and support requests in one place.",
  },
  {
    question: "Will we own the source code and intellectual property?",
    answer:
      "Yes. Upon project completion and final settlement as per the agreed scope, clients receive full ownership of their custom deliverables, repositories, and deployment configurations.",
  },
  {
    question: "Do you provide post-launch support and future scaling?",
    answer:
      "Yes. We architect systems cleanly so new features, mobile apps, payment providers, or automation modules can be added smoothly as your business grows.",
  },
];

export function getServiceBySlug(slug: string): ServicePillar | undefined {
  return SERVICE_PILLARS.find((s) => s.slug === slug);
}
