import type { Metadata } from "next";
import { ShieldCheck, Clock, FileCheck2 } from "lucide-react";
import {
  QuoteForm,
  type SelectedQuotePlan,
} from "@/components/forms/QuoteForm";
import { resolveAuthoritativePlanPrice } from "@/lib/services/pricing-catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Submit your project inquiry to MISTI AGENCY for software, website, mobile app, game development, AI automation, branding, or digital growth.",
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; plan?: string; billing?: string }>;
}) {
  const { service, plan, billing } = await searchParams;

  let selectedPlan: SelectedQuotePlan | null = null;
  if (plan) {
    const resolved = await resolveAuthoritativePlanPrice({
      planId: plan,
      billingPeriod:
        billing === "yearly"
          ? "yearly"
          : billing === "monthly"
            ? "monthly"
            : "one-time",
      currency: "INR",
    });

    if (resolved) {
      selectedPlan = {
        planId: resolved.planId,
        planName: resolved.planName,
        category: resolved.category,
        billingPeriod: resolved.billingPeriod,
        amountInr: resolved.amountMajor,
        usdRate: resolved.appliedUsdRate,
        requiresCustomQuote: resolved.requiresCustomQuote,
        discountAppliedPercent: resolved.discountAppliedPercent,
      };
    }
  }

  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
            Project Inquiry
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-[#111111] sm:text-5xl">
            Request a Project Quotation
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#4B5563]">
            Tell us what you want to build. We review every inquiry carefully
            and respond with a structured technical scope, timeline, and budget
            breakdown.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <QuoteForm defaultService={service} selectedPlan={selectedPlan} />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[12px] border border-[#D9D9D9] bg-[#F5F7FA] p-6">
              <h2 className="text-base font-bold text-[#111111]">
                What happens next?
              </h2>
              <ul className="mt-4 space-y-4 text-sm text-[#4B5563]">
                <li className="flex items-start gap-3">
                  <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-[#009DFF]" />
                  <span>
                    We review your project goals, reference links, and technical
                    requirements.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#009DFF]" />
                  <span>
                    You receive a tailored milestone plan, timeline, and clear
                    quotation.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#009DFF]" />
                  <span>
                    Once approved, your inquiry converts into a live project
                    inside your secure Client Dashboard.
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
