import type { Metadata } from "next";
import { PricingContent } from "@/components/marketing/PricingContent";

export const metadata: Metadata = {
  title: "Pricing & Plans | MISTI AGENCY",
  description:
    "Transparent one-time project plans and monthly or yearly support & growth subscriptions from MISTI AGENCY.",
};

export default function PricingPage() {
  return <PricingContent />;
}
