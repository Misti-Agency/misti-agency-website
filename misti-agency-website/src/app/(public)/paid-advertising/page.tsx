import type { Metadata } from "next";
import { getPricingCatalog } from "@/lib/services/pricing-catalog";
import { PaidAdsPageContent } from "@/components/marketing/PaidAdsPageContent";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Paid Advertising Management | MISTI AGENCY",
  description:
    "Meta Ads management plans (Ads Starter, Ads Growth, Ads Premium) with transparent agency management fees separate from client-owned ad budgets.",
};

export default async function PaidAdvertisingPage() {
  const catalog = await getPricingCatalog();
  return <PaidAdsPageContent catalog={catalog} />;
}
