import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICE_PILLARS, getServiceBySlug } from "@/lib/data/services";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { ButtonLink } from "@/components/ui/Button";

export function generateStaticParams() {
  return SERVICE_PILLARS.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.name,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#009DFF]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#009DFF] border border-[#D9D9D9]">
              <ServiceIcon name={service.icon} className="h-6 w-6" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
              MISTI AGENCY Division
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold text-[#111111] sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[#4B5563]">
            {service.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink
              href={`/quote?service=${service.slug}`}
              variant="primary"
              size="lg"
            >
              Start a {service.name} Project
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/pricing" variant="outline" size="lg">
              View Pricing Plans
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Sub-Services */}
      <section className="border-b border-[#D9D9D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#111111]">
            Capabilities Included
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.subServices.map((sub) => (
              <div
                key={sub}
                className="flex items-center gap-3 rounded-[10px] border border-[#D9D9D9] bg-[#F5F7FA] p-4"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#009DFF]" />
                <span className="text-sm font-semibold text-[#111111]">
                  {sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-[12px] border border-[#D9D9D9] bg-white p-8">
            <h2 className="text-xl font-bold text-[#111111]">Key Features</h2>
            <ul className="mt-5 space-y-3">
              {service.features.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-6 text-[#4B5563]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#009DFF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[12px] border border-[#D9D9D9] bg-white p-8">
            <h2 className="text-xl font-bold text-[#111111]">
              Business Benefits
            </h2>
            <ul className="mt-5 space-y-3">
              {service.benefits.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-6 text-[#4B5563]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0C85D0]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-b border-[#D9D9D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#111111]">
            Delivery Process
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="rounded-[12px] border border-[#D9D9D9] bg-[#F5F7FA] p-6"
              >
                <span className="font-heading text-xl font-bold text-[#009DFF]">
                  {step.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#111111]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#4B5563]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs + CTA */}
      <section className="bg-[#F5F7FA]">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-[#111111]">
            {service.name} FAQs
          </h2>
          <div className="mt-8">
            <FaqAccordion items={service.faqs} />
          </div>

          <div className="mt-12 rounded-[14px] bg-[#111111] p-8 text-center text-white sm:p-10">
            <h3 className="text-2xl font-bold">
              Ready to plan your {service.name.toLowerCase()} project?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-300">
              Tell us about your goals, timeline, and budget range to receive a
              clear technical proposal.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <ButtonLink
                href={`/quote?service=${service.slug}`}
                variant="primary"
                size="md"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
