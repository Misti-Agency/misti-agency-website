import type { Metadata } from "next";
import { getActivePricingPlans } from "@/lib/services/pricing";
import { PricingGrid } from "@/components/marketing/PricingGrid";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description:
    "Transparent, dynamic pricing plans and custom project quotations from MISTI AGENCY.",
};

export default async function PricingPage() {
  const plans = await getActivePricingPlans();

  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
            Pricing &amp; Plans
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-[#111111] sm:text-5xl">
            Clear plans for startups, growing teams, and enterprises.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#4B5563]">
            Choose a structured service plan or request a custom milestone
            quotation. Indian payments are verified securely via Razorpay with
            digital invoicing.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <PricingGrid plans={plans} />
        </div>
      </section>
    </>
  );
}
