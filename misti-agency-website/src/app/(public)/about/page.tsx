import type { Metadata } from "next";
import { ArrowRight, ShieldCheck, Target, Compass, Layers } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MISTI AGENCY — a full-service technology, software, game development, AI, and digital solutions company serving India and worldwide.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Engineering Integrity",
    description:
      "We ship secure, maintainable systems and never cut corners on authentication, payment verification, or data safety.",
  },
  {
    icon: Target,
    title: "Outcome Driven",
    description:
      "Every design decision and line of code is tied to measurable business utility, speed, and reliability.",
  },
  {
    icon: Compass,
    title: "Radical Transparency",
    description:
      "Clear scopes, honest timelines, genuine portfolio items, and direct visibility inside your Client Portal.",
  },
  {
    icon: Layers,
    title: "Built for Tomorrow",
    description:
      "Modular architecture prepared for future SaaS platforms, AI products, mobile apps, and international scale.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
            About MISTI AGENCY
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-[#111111] sm:text-5xl">
            We Build. We Innovate. We Grow.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#4B5563]">
            MISTI AGENCY is a technology, software, game development, and
            digital solutions company serving clients across India and global
            markets. We partner with founders, growing businesses, and
            enterprises to turn complex ideas into dependable digital products.
          </p>
        </div>
      </section>

      <section className="border-b border-[#D9D9D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#111111] sm:text-3xl">
            Our Core Principles
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[12px] border border-[#D9D9D9] bg-[#F5F7FA] p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#009DFF] border border-[#D9D9D9]">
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

      <section className="bg-[#111111] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Let&apos;s build something dependable together.
            </h2>
            <p className="mt-2 text-sm text-gray-300">
              Start a conversation with our engineering and product team.
            </p>
          </div>
          <ButtonLink href="/quote" variant="primary" size="lg">
            Start a Project
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
