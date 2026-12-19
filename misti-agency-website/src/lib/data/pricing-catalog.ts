export interface ProjectPlanItem {
  id: string;
  badge: string;
  name: string;
  startingPriceInr: number | null; // null = Custom Quotation
  priceLabel: string;
  desc: string;
  highlight?: boolean;
  inclusions: string[];
  exclusions: string[];
  ctaLabel: string;
}

export interface SubscriptionPlanItem {
  id: string;
  name: string;
  monthlyPriceInr: number;
  isStartingAt?: boolean;
  desc: string;
  highlight?: boolean;
  inclusions: string[];
  exclusions: string[];
}

export interface ServiceCategoryPricing {
  id: string;
  category: string;
  note: string;
  items: {
    id: string;
    name: string;
    startingPriceInr: number;
    billing: "one-time" | "monthly";
    scopeNote: string;
  }[];
}

export interface GrowthPlanItem {
  id: string;
  name: string;
  monthlyPriceInr: number;
  desc: string;
  highlight?: boolean;
  deliverableSummary: string;
  inclusions: string[];
  exclusions: string[];
}

export interface AddonItem {
  id: string;
  name: string;
  priceInr: number;
  unit: string;
  category: "social-media" | "paid-ads" | "general";
}

export interface PricingCatalog {
  yearlyDiscountPercent: number;
  usdExchangeRate: number;
  projectPlans: ProjectPlanItem[];
  subscriptionPlans: SubscriptionPlanItem[];
  serviceCategories: ServiceCategoryPricing[];
  socialMediaPlans: GrowthPlanItem[];
  paidAdsPlans: GrowthPlanItem[];
  addons: AddonItem[];
}

export const DEFAULT_PRICING_CATALOG: PricingCatalog = {
  yearlyDiscountPercent: 10,
  usdExchangeRate: 84,
  projectPlans: [
    {
      id: "project-starter",
      badge: "Launch Package",
      name: "Starter",
      startingPriceInr: 9999,
      priceLabel: "Starting at",
      desc: "For simple, fast-turnaround websites and launch-ready online presence.",
      inclusions: [
        "Single-page professional website",
        "Mobile responsive design",
        "Contact form integration",
        "Basic on-page SEO setup",
        "2 revision rounds",
        "Basic deployment assistance",
      ],
      exclusions: [
        "Domain registration, hosting & cloud charges",
        "Additional pages or custom backend logic",
        "Paid themes, plugins, or third-party API costs",
        "Ongoing monthly maintenance & content updates",
      ],
      ctaLabel: "Get Started",
    },
    {
      id: "project-professional",
      badge: "Most Popular",
      name: "Professional",
      startingPriceInr: 29999,
      priceLabel: "Starting at",
      desc: "For growing businesses that need a multi-page website or structured web platform.",
      highlight: true,
      inclusions: [
        "Multi-page business website",
        "Premium UI/UX layout",
        "Admin-editable content (where scoped)",
        "Advanced SEO setup",
        "Analytics integration",
        "3 revision rounds",
        "Deployment assistance",
      ],
      exclusions: [
        "Domain, hosting, server & database usage fees",
        "Paid third-party APIs, SMS/WhatsApp & email credits",
        "Extra revisions or features outside approved scope",
        "Ongoing monthly marketing or support retainer",
      ],
      ctaLabel: "Get Started",
    },
    {
      id: "project-enterprise",
      badge: "Enterprise",
      name: "Enterprise",
      startingPriceInr: null,
      priceLabel: "Custom Quote",
      desc: "For custom software, mobile apps, games, and AI platforms with milestone delivery.",
      inclusions: [
        "Custom software architecture",
        "Database and backend development",
        "Client dashboards & role permissions",
        "Secure payment & subscription integrations",
        "Custom applications, games & AI platforms",
        "Project-based milestone schedule",
        "Dedicated support options",
      ],
      exclusions: [
        "Cloud infrastructure, AI API credits & third-party licenses",
        "Payment gateway transaction fees",
        "Unscoped feature additions without change quotation",
      ],
      ctaLabel: "Request Custom Quote",
    },
  ],
  subscriptionPlans: [
    {
      id: "sub-care",
      name: "Care",
      monthlyPriceInr: 1499,
      isStartingAt: false,
      desc: "Essential uptime monitoring, security patches & fixed monthly updates.",
      inclusions: [
        "Uptime & availability monitoring",
        "Up to 2 minor content updates per month",
        "Security patches & routine health checks",
        "Up to 1 hour minor bug fixes per month",
        "Email support (within 48 business hours)",
      ],
      exclusions: [
        "No unlimited edits or full redesigns",
        "New feature development (quoted separately)",
        "Domain, hosting & third-party renewal fees",
      ],
    },
    {
      id: "sub-growth",
      name: "Growth",
      monthlyPriceInr: 5999,
      isStartingAt: false,
      desc: "Website maintenance plus structured monthly growth & content support.",
      highlight: true,
      inclusions: [
        "Everything in Care plan",
        "Up to 4 website content updates per month",
        "Up to 8 social media posts per month",
        "Monthly performance & analytics report",
        "Priority email & WhatsApp support (24h SLA)",
      ],
      exclusions: [
        "Meta/Google ad spend budget (paid directly by client)",
        "On-location video shooting or raw media shoots",
        "Major new software modules or unlimited revisions",
      ],
    },
    {
      id: "sub-scale",
      name: "Scale",
      monthlyPriceInr: 14999,
      isStartingAt: true,
      desc: "Dedicated monthly development hours & growth retainer for scaling teams.",
      inclusions: [
        "Everything in Growth plan",
        "Up to 12 dedicated development/growth hours per month",
        "Ongoing SEO & content strategy execution",
        "Monthly technical review & roadmap planning",
        "Dedicated account manager",
      ],
      exclusions: [
        "Unused monthly hours do not roll over",
        "No unlimited development or 24/7 emergency SLA",
        "Third-party tools, cloud servers & ad budgets separate",
      ],
    },
  ],
  serviceCategories: [
    {
      id: "svc-website",
      category: "Website Development",
      note: "Final pricing depends on page count, custom UI, and integrations.",
      items: [
        {
          id: "svc-landing",
          name: "Landing Pages",
          startingPriceInr: 9999,
          billing: "one-time",
          scopeNote: "High-converting responsive single page with lead form",
        },
        {
          id: "svc-business-web",
          name: "Business Websites",
          startingPriceInr: 19999,
          billing: "one-time",
          scopeNote: "Multi-page corporate website with SEO & analytics",
        },
        {
          id: "svc-web-apps",
          name: "Web Applications",
          startingPriceInr: 49999,
          billing: "one-time",
          scopeNote: "Custom dashboards, auth & database (complex builds: custom quote)",
        },
      ],
    },
    {
      id: "svc-ecommerce",
      category: "E-commerce Development",
      note: "Payment gateway & shipping API fees are charged by respective providers.",
      items: [
        {
          id: "svc-ecom-store",
          name: "E-commerce",
          startingPriceInr: 39999,
          billing: "one-time",
          scopeNote: "Product catalog, cart, checkout & order admin panel",
        },
      ],
    },
    {
      id: "svc-software",
      category: "Software Development",
      note: "Complex multi-tenant or ERP systems require a custom milestone quotation.",
      items: [
        {
          id: "svc-custom-software",
          name: "Custom Software",
          startingPriceInr: 49999,
          billing: "one-time",
          scopeNote: "Tailored internal tools, portals & SaaS MVPs",
        },
      ],
    },
    {
      id: "svc-app",
      category: "App Development",
      note: "Play Store / App Store developer accounts are owned by the client.",
      items: [
        {
          id: "svc-android-app",
          name: "Android Apps",
          startingPriceInr: 39999,
          billing: "one-time",
          scopeNote: "Production Android builds (iOS / complex apps: custom quote)",
        },
      ],
    },
    {
      id: "svc-game",
      category: "Game Development",
      note: "3D, multiplayer, and live-ops games are always quoted custom.",
      items: [
        {
          id: "svc-2d-game",
          name: "2D Games",
          startingPriceInr: 24999,
          billing: "one-time",
          scopeNote: "Casual 2D mobile/web games with AdMob or store readiness",
        },
      ],
    },
    {
      id: "svc-ai",
      category: "AI & Automation",
      note: "AI API token/credit usage is billed directly to the client's API account.",
      items: [
        {
          id: "svc-ai-chatbot",
          name: "AI Chatbot Integration",
          startingPriceInr: 14999,
          billing: "one-time",
          scopeNote: "Website or support assistant connected to your business FAQ",
        },
        {
          id: "svc-ai-automation",
          name: "AI Automation",
          startingPriceInr: 19999,
          billing: "one-time",
          scopeNote: "Lead routing, email/CRM workflows & automated reporting",
        },
      ],
    },
    {
      id: "svc-design",
      category: "UI/UX and Branding",
      note: "Delivered with clean source assets and brand guidelines.",
      items: [
        {
          id: "svc-logo-brand",
          name: "Logo & Branding",
          startingPriceInr: 4999,
          billing: "one-time",
          scopeNote: "Primary logo, typography, color palette & social kit",
        },
        {
          id: "svc-uiux",
          name: "UI/UX Design",
          startingPriceInr: 9999,
          billing: "one-time",
          scopeNote: "Wireframes & high-fidelity web/mobile interface prototypes",
        },
      ],
    },
    {
      id: "svc-marketing",
      category: "Digital Marketing",
      note: "Paid advertising budgets are always separate from management fees.",
      items: [
        {
          id: "svc-smm",
          name: "Social Media Management",
          startingPriceInr: 4999,
          billing: "monthly",
          scopeNote: "Monthly content planning, editing & scheduling packages",
        },
      ],
    },
  ],
  socialMediaPlans: [
    {
      id: "smm-starter",
      name: "Starter",
      monthlyPriceInr: 5999,
      desc: "Consistent Instagram presence with professionally edited reels and posts.",
      deliverableSummary: "8 Posts + 4 Reels · 1 Platform (Instagram)",
      inclusions: [
        "8 Social Media Posts per month",
        "4 Professional Reels Edits per month",
        "Instagram Management",
        "Captions & Hashtags",
        "Content Scheduling",
        "Monthly Report",
      ],
      exclusions: [
        "Video shooting & on-location production (client supplies raw media)",
        "Meta advertising budget (always separate)",
        "Extra reels, extra creatives, or additional platforms (charged separately)",
        "No guarantee of specific follower counts, viral reach, or sales",
      ],
    },
    {
      id: "smm-growth",
      name: "Growth",
      monthlyPriceInr: 9999,
      desc: "Multi-platform brand consistency across Instagram & Facebook.",
      highlight: true,
      deliverableSummary: "12 Posts + 8 Reels · Instagram + Facebook",
      inclusions: [
        "12 Social Media Posts per month",
        "8 Professional Reels Edits per month",
        "Instagram + Facebook Management",
        "Monthly Content Calendar",
        "Basic Community Management (comments & DM triage)",
        "Monthly Analytics",
      ],
      exclusions: [
        "On-location filming, studio shoots & actor/model fees",
        "Paid advertising spend or boosted post budgets",
        "Additional platforms (LinkedIn / YouTube) billed separately",
        "No guarantee of followers, leads, or revenue outcomes",
      ],
    },
    {
      id: "smm-premium",
      name: "Premium",
      monthlyPriceInr: 16999,
      desc: "High-output content engine with advanced strategy and priority support.",
      deliverableSummary: "16 Posts + 12 Reels · Instagram + Facebook",
      inclusions: [
        "16 Social Media Posts per month",
        "12 Professional Reels Edits per month",
        "Instagram + Facebook Management",
        "Advanced Content Strategy",
        "Active Community Management",
        "Monthly Performance Report",
        "Priority Support",
      ],
      exclusions: [
        "On-location video shooting & physical photography",
        "Paid advertising spend (managed & billed separately)",
        "Unlimited revisions or extra deliverables beyond package cap",
        "No guarantee of followers, leads, or sales results",
      ],
    },
  ],
  paidAdsPlans: [
    {
      id: "ads-starter",
      name: "Ads Starter",
      monthlyPriceInr: 2999,
      desc: "Structured Meta campaign setup and monthly monitoring for small budgets.",
      deliverableSummary: "1–2 Active Campaigns · Management Fee Only",
      inclusions: [
        "1–2 Active Campaigns",
        "Campaign Setup in your Meta Ad Account",
        "Audience Targeting",
        "Basic Monitoring",
        "Monthly Reporting",
      ],
      exclusions: [
        "Meta advertising budget (paid directly by client to Meta)",
        "On-location ad filming or raw product shoots",
        "Landing page design/development (quoted separately)",
        "No guarantee of leads, ROAS, or sales volume",
      ],
    },
    {
      id: "ads-growth",
      name: "Ads Growth",
      monthlyPriceInr: 4999,
      desc: "Hands-on audience research, creative setup & continuous optimization.",
      highlight: true,
      deliverableSummary: "Up to 4 Active Campaigns · Management Fee Only",
      inclusions: [
        "Up to 4 Active Campaigns",
        "Audience Research",
        "Ad Creative Setup (using client-supplied raw assets)",
        "Ongoing Campaign Optimization",
        "Monthly Analytics",
      ],
      exclusions: [
        "Meta advertising spend (billed directly to client's Meta Ad Account)",
        "Video production, models, or external paid stock licenses",
        "Additional ad platforms (Google/YouTube Ads quoted separately)",
        "No guarantee of specific leads, sales, or CPA targets",
      ],
    },
    {
      id: "ads-premium",
      name: "Ads Premium",
      monthlyPriceInr: 7999,
      desc: "Full-funnel paid advertising management with retargeting & A/B testing.",
      deliverableSummary: "Full-Funnel Campaigns · Management Fee Only",
      inclusions: [
        "Advanced Campaign Management",
        "Retargeting Setup",
        "Structured A/B Testing",
        "Conversion Tracking & Pixel/Events Setup",
        "Advanced Performance Reporting",
      ],
      exclusions: [
        "Meta advertising budget (always paid directly by client)",
        "Third-party CRM, landing page tools, or tracking subscriptions",
        "On-location commercial shoots",
        "No guarantee of followers, leads, sales, or advertising outcomes",
      ],
    },
  ],
  addons: [
    {
      id: "addon-extra-reel",
      name: "Additional Professional Reel Edit",
      priceInr: 799,
      unit: "per reel",
      category: "social-media",
    },
    {
      id: "addon-extra-creative",
      name: "Additional Social / Ad Creative Design",
      priceInr: 399,
      unit: "per design",
      category: "social-media",
    },
    {
      id: "addon-extra-platform",
      name: "Additional Platform Management (LinkedIn / YouTube Shorts / X)",
      priceInr: 2499,
      unit: "per month / platform",
      category: "social-media",
    },
    {
      id: "addon-ad-creative-pack",
      name: "Ad Creative Variation Pack (5 Static / Motion Ads)",
      priceInr: 1999,
      unit: "per pack",
      category: "paid-ads",
    },
    {
      id: "addon-extra-campaign",
      name: "Additional Active Ad Campaign Setup & Monitoring",
      priceInr: 1499,
      unit: "per campaign / month",
      category: "paid-ads",
    },
  ],
};

export function computeYearlyInr(monthlyInr: number, discountPercent: number): number {
  const safeDiscount = Math.max(0, Math.min(50, discountPercent));
  return Math.round(monthlyInr * 12 * (1 - safeDiscount / 100));
}

export function formatCurrencyAmount(
  inrAmount: number,
  currency: "INR" | "USD",
  usdRate: number
): string {
  if (currency === "USD") {
    const safeRate = usdRate > 0 ? usdRate : 84;
    const usd = Math.max(1, Math.round(inrAmount / safeRate));
    return `$${usd.toLocaleString("en-US")}`;
  }
  return `₹${Math.round(inrAmount).toLocaleString("en-IN")}`;
}
