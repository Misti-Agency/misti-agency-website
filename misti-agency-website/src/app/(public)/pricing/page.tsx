import type { Metadata } from "next";
import { getPricingCatalog } from "@/lib/services/pricing-catalog";
import { PricingContent } from "@/components/marketing/PricingContent";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pricing & Plans | MISTI AGENCY",
  description:
    "Transparent starting project prices, monthly/yearly support plans with 10% annual savings, service-wise rates, and third-party cost clarity from MISTI AGENCY.",
};

export default async function PricingPage() {
  const catalog = await getPricingCatalog();
  return <PricingContent catalog={catalog} />;
}
