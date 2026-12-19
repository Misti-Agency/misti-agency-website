import type { Metadata } from "next";
import { getPricingCatalog } from "@/lib/services/pricing-catalog";
import { SocialMediaPageContent } from "@/components/marketing/SocialMediaPageContent";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Social Media Management Plans | MISTI AGENCY",
  description:
    "Professional Social Media Management plans (Starter, Growth, Premium) with clear posts, reels edits, exclusions, and transparent monthly terms.",
};

export default async function SocialMediaManagementPage() {
  const catalog = await getPricingCatalog();
  return <SocialMediaPageContent catalog={catalog} />;
}
