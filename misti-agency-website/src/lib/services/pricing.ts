import { createPublicSupabaseClient } from "@/lib/supabase/public";

export interface PricingPlan {
  id: string;
  slug: string;
  name: string;
  tier: "starter" | "professional" | "enterprise" | "custom";
  billing_cycle: "one_time" | "monthly" | "yearly" | "custom";
  currency_code: string;
  price_minor: number;
  description: string;
  features: string[];
  is_featured: boolean;
  sort_order: number;
}

export async function getActivePricingPlans(): Promise<PricingPlan[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("pricing_plans")
    .select(
      "id, slug, name, tier, billing_cycle, currency_code, price_minor, description, features, is_featured, sort_order"
    )
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("price_minor", { ascending: true });

  if (error || !data) return [];

  return data.map((row) => ({
    ...row,
    features: Array.isArray(row.features) ? (row.features as string[]) : [],
  })) as PricingPlan[];
}
