import type { Metadata } from "next";
import { GENERAL_FAQS, SERVICE_PILLARS } from "@/lib/data/services";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about MISTI AGENCY services, pricing, payments, timelines, and support.",
};

export default function FaqPage() {
  const allServiceFaqs = SERVICE_PILLARS.flatMap((s) => s.faqs);

  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
            Help Center
          </p>
          <h1 className="mt-3 text-4xl font-bold text-[#111111]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base text-[#4B5563]">
            Clear answers on how we scope, build, price, and support projects.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
          <div>
            <h2 className="mb-5 text-xl font-bold text-[#111111]">
              General &amp; Billing
            </h2>
            <FaqAccordion items={GENERAL_FAQS} />
          </div>

          <div>
            <h2 className="mb-5 text-xl font-bold text-[#111111]">
              Services &amp; Technical Delivery
            </h2>
            <FaqAccordion items={allServiceFaqs} />
          </div>

          <div className="rounded-[12px] border border-[#D9D9D9] bg-[#F5F7FA] p-8 text-center">
            <h3 className="text-lg font-bold text-[#111111]">
              Still have a specific question?
            </h3>
            <p className="mt-2 text-sm text-[#4B5563]">
              Reach out directly and our team will respond with clear details.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <ButtonLink href="/contact" variant="primary" size="sm">
                Contact Us
              </ButtonLink>
              <ButtonLink href="/quote" variant="outline" size="sm">
                Request a Quote
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
