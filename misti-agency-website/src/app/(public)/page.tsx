import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Zap,
  Globe2,
  Clock,
  FolderKanban,
  MessageSquareQuote,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SERVICE_PILLARS, GENERAL_FAQS } from "@/lib/data/services";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";

const WHY_CHOOSE = [
  {
    icon: Layers,
    title: "Architecture Built to Scale",
    description:
      "Clean, modular codebases engineered for today's launch and tomorrow's expansion across web, mobile, and SaaS.",
  },
  {
    icon: ShieldCheck,
    title: "Security-First Engineering",
    description:
      "Server-side validation, role-based access control, encrypted credentials, and zero-trust payment verification.",
  },
  {
    icon: Zap,
    title: "Performance & SEO Discipline",
    description:
      "Fast load times, clean technical SEO, and mobile-first responsive engineering across every deliverable.",
  },
  {
    icon: Globe2,
    title: "India + Global Delivery Standards",
    description:
      "Transparent communication, milestone visibility through our Client Portal, and international code quality.",
  },
];

const DEV_PROCESS = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "We align on business objectives, technical requirements, timeline, and architecture before writing a single line of code.",
  },
  {
    step: "02",
    title: "System & UI/UX Design",
    description:
      "Structured database schemas, security boundaries, and minimal corporate interfaces built for clarity and conversion.",
  },
  {
    step: "03",
    title: "Agile Engineering",
    description:
      "Production-grade development in transparent milestones with real staging previews and clean Git version control.",
  },
  {
    step: "04",
    title: "QA, Security & Launch",
    description:
      "Cross-device testing, performance profiling, payment verification, and smooth deployment with full documentation.",
  },
  {
    step: "05",
    title: "Growth & Long-Term Support",
    description:
      "Post-launch monitoring, iterative feature updates, and scalable infrastructure as your business expands.",
  },
];

const TECH_GROUPS = [
  {
    category: "Frontend & Web",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5 / WebGL"],
  },
  {
    category: "Backend & Databases",
    items: ["Node.js", "PostgreSQL", "Supabase", "Firebase", "REST & Server Actions"],
  },
  {
    category: "Mobile & Games",
    items: ["Android", "Flutter", "Capacitor", "2D / 3D Web & Mobile Engines"],
  },
  {
    category: "AI, Cloud & Payments",
    items: ["AI APIs & Automation", "Vercel", "GitHub Actions", "Razorpay", "Google Cloud"],
  },
];

export default function HomePage() {
  return (
    <>
      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#D9D9D9] bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#009DFF]/[0.05] to-transparent"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9D9D9] bg-[#F5F7FA] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
              Full-Service Technology &amp; Digital Solutions Agency
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
              We Build. We Innovate.{" "}
              <span className="text-[#009DFF]">We Grow.</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#4B5563]">
              Your Partner in Technology &amp; Digital Growth. We engineer
              enterprise-ready websites, custom business software, mobile
              applications, games, AI automation, and digital growth systems for
              ambitious organizations in India and worldwide.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="/services" variant="primary" size="lg">
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/quote" variant="outline" size="lg">
                Start a Project
              </ButtonLink>
            </div>
            <div className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-[#D9D9D9] pt-8 sm:grid-cols-3">
              <div>
                <p className="font-heading text-lg font-bold text-[#111111]">
                  7 Core Divisions
                </p>
                <p className="mt-1 text-xs text-[#4B5563]">
                  End-to-end engineering &amp; digital delivery
                </p>
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-[#111111]">
                  India + Global
                </p>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Built to international business standards
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-heading text-lg font-bold text-[#111111]">
                  Security-First
                </p>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Verified architecture &amp; transparent milestones
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPANY INTRODUCTION */}
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
              About MISTI AGENCY
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#111111] sm:text-4xl">
              Technology built with discipline, clarity, and long-term vision.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base leading-8 text-[#4B5563]">
              MISTI AGENCY is a multi-disciplinary technology and digital
              solutions partner focused on building reliable products that solve
              real business challenges. Instead of stitched-together templates or
              short-lived hacks, we design clean software architectures, refined
              user interfaces, and scalable systems that continue delivering
              value as your company grows.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Transparent project timelines & direct communication",
                "Maintainable, documented production source code",
                "Unified design, software, game & AI capabilities",
                "Dedicated Client Portal for live project visibility",
              ].map((point) => (
                <div key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#009DFF]" />
                  <span className="text-sm font-medium text-[#111111]">
                    {point}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink href="/about" variant="outline" size="md">
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW */}
      <section className="border-b border-[#D9D9D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
                Our Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#111111] sm:text-4xl">
                Full-spectrum technology &amp; digital services.
              </h2>
            </div>
            <ButtonLink href="/services" variant="outline" size="sm">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PILLARS.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-[12px] border border-[#D9D9D9] bg-white p-6 transition-all duration-200 hover:border-[#009DFF] hover:shadow-sm"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#F5F7FA] text-[#009DFF] transition-colors group-hover:bg-[#009DFF] group-hover:text-white">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#111111]">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#4B5563]">
                    {service.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.subServices.slice(0, 3).map((sub) => (
                      <span
                        key={sub}
                        className="rounded-md bg-[#F5F7FA] px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C85D0] group-hover:text-[#009DFF]">
                  Explore service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE MISTI AGENCY */}
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
              Why Choose MISTI AGENCY
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#111111] sm:text-4xl">
              Engineered for reliability, built for business growth.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[12px] border border-[#D9D9D9] bg-white p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#009DFF]/10 text-[#009DFF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS (Dynamic DB-Ready — Zero Fake Case Studies) */}
      <section className="border-b border-[#D9D9D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
                Portfolio &amp; Case Studies
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#111111] sm:text-4xl">
                Featured Work
              </h2>
            </div>
            <ButtonLink href="/portfolio" variant="outline" size="sm">
              Visit Portfolio
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-10 rounded-[12px] border border-dashed border-[#D9D9D9] bg-[#F5F7FA] p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#009DFF] border border-[#D9D9D9]">
              <FolderKanban className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#111111]">
              Verified Case Studies Published Directly From Our Studio
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#4B5563]">
              We only showcase genuine, delivered websites, games, software
              systems, mobile apps, and AI solutions. Published case studies
              appear here automatically once approved in our Portfolio CMS.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/portfolio" variant="secondary" size="sm">
                Explore Portfolio Hub
              </ButtonLink>
              <ButtonLink href="/quote" variant="outline" size="sm">
                Request Relevant Samples
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 7. OUR DEVELOPMENT PROCESS */}
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
              How We Work
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#111111] sm:text-4xl">
              Our Development Process
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {DEV_PROCESS.map((stage) => (
              <div
                key={stage.step}
                className="rounded-[12px] border border-[#D9D9D9] bg-white p-6"
              >
                <span className="font-heading text-2xl font-bold text-[#009DFF]">
                  {stage.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#111111]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#4B5563]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TECHNOLOGIES WE WORK WITH */}
      <section className="border-b border-[#D9D9D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
              Technology Stack
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#111111] sm:text-4xl">
              Technologies We Work With
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-[12px] border border-[#D9D9D9] bg-[#F5F7FA] p-6"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#111111]">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2 text-sm text-[#4B5563]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#009DFF]" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CLIENT TESTIMONIALS (Genuine Only — Zero Fake Reviews) */}
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
              Client Trust
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#111111] sm:text-4xl">
              Client Testimonials
            </h2>
          </div>

          <div className="mt-10 rounded-[12px] border border-[#D9D9D9] bg-white p-8 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#009DFF]/10 text-[#009DFF]">
                <MessageSquareQuote className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#111111]">
                  100% Genuine &amp; Verified Feedback Policy
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-[#4B5563]">
                  We never publish fabricated reviews or stock client logos.
                  Verified testimonials submitted by MISTI AGENCY clients appear
                  here automatically once approved via our Admin Dashboard.
                </p>
              </div>
            </div>
            <div className="mt-5 shrink-0 sm:mt-0">
              <ButtonLink href="/contact" variant="outline" size="sm">
                Share Your Feedback
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="border-b border-[#D9D9D9] bg-white">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
              Answers
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#111111] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-10">
            <FaqAccordion items={GENERAL_FAQS} />
          </div>
          <div className="mt-8 text-center">
            <ButtonLink href="/faq" variant="ghost" size="sm">
              View Full FAQ Page
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 11. FINAL CONTACT CTA */}
      <section className="bg-[#111111] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-20 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#009DFF]">
              <Clock className="h-4 w-4" />
              Ready When You Are
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Have a software, game, website, or AI project in mind?
            </h2>
            <p className="mt-4 text-base leading-7 text-gray-300">
              Share your requirements and receive a clear technical roadmap,
              timeline, and tailored proposal from the MISTI AGENCY team.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href="/quote" variant="primary" size="lg">
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white/25 bg-transparent text-white hover:border-white hover:bg-white/10"
            >
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
