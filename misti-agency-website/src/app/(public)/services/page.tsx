import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICE_PILLARS } from "@/lib/data/services";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore MISTI AGENCY services: Game Development, Website Development, Software Development, App Development, AI & Automation, Design & Branding, and Digital Marketing.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
            Our Services
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-[#111111] sm:text-5xl">
            Specialized technology &amp; digital divisions under one roof.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#4B5563]">
            Every service we offer is backed by clean engineering, structured
            project management, and transparent deliverables.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
          {SERVICE_PILLARS.map((service) => (
            <div
              key={service.slug}
              className="grid gap-8 rounded-[14px] border border-[#D9D9D9] bg-white p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#009DFF]/10 text-[#009DFF]">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-2xl font-bold text-[#111111]">
                  {service.name}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#4B5563]">
                  {service.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink
                    href={`/services/${service.slug}`}
                    variant="primary"
                    size="sm"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                  <ButtonLink
                    href={`/quote?service=${service.slug}`}
                    variant="outline"
                    size="sm"
                  >
                    Inquire Now
                  </ButtonLink>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                  What We Deliver
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.subServices.map((sub) => (
                    <Link
                      key={sub}
                      href={`/services/${service.slug}`}
                      className="flex items-center gap-2.5 rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] px-4 py-3 text-sm font-medium text-[#111111] transition-colors hover:border-[#009DFF]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#009DFF]" />
                      {sub}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
