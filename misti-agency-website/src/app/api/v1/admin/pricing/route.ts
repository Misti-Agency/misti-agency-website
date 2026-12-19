import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getVerifiedAdminSession } from "@/lib/auth/session";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import {
  getPricingCatalog,
  mergePricingCatalog,
  PRICING_CATALOG_KEY,
} from "@/lib/services/pricing-catalog";

const projectPlanSchema = z.object({
  id: z.string().min(1),
  badge: z.string(),
  name: z.string().min(1),
  startingPriceInr: z.number().nonnegative().nullable(),
  priceLabel: z.string(),
  desc: z.string(),
  highlight: z.boolean().optional(),
  inclusions: z.array(z.string()),
  exclusions: z.array(z.string()),
  ctaLabel: z.string().min(1),
});

const subscriptionPlanSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  monthlyPriceInr: z.number().nonnegative(),
  isStartingAt: z.boolean().optional(),
  desc: z.string(),
  highlight: z.boolean().optional(),
  inclusions: z.array(z.string()),
  exclusions: z.array(z.string()),
});

const serviceCategorySchema = z.object({
  id: z.string().min(1),
  category: z.string().min(1),
  note: z.string(),
  items: z.array(
    z.object({
      id: z.string().min(1),
      name: z.string().min(1),
      startingPriceInr: z.number().nonnegative(),
      billing: z.enum(["one-time", "monthly"]),
      scopeNote: z.string(),
    })
  ),
});

const growthPlanSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  monthlyPriceInr: z.number().nonnegative(),
  desc: z.string(),
  highlight: z.boolean().optional(),
  deliverableSummary: z.string(),
  inclusions: z.array(z.string()),
  exclusions: z.array(z.string()),
});

const addonSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  priceInr: z.number().nonnegative(),
  unit: z.string(),
  category: z.enum(["social-media", "paid-ads", "general"]),
});

const catalogSchema = z.object({
  yearlyDiscountPercent: z.number().min(0).max(50),
  usdExchangeRate: z.number().positive(),
  projectPlans: z.array(projectPlanSchema).min(1),
  subscriptionPlans: z.array(subscriptionPlanSchema).min(1),
  serviceCategories: z.array(serviceCategorySchema).min(1),
  socialMediaPlans: z.array(growthPlanSchema).min(1),
  paidAdsPlans: z.array(growthPlanSchema).min(1),
  addons: z.array(addonSchema).min(1),
});

export async function GET() {
  const session = await getVerifiedAdminSession();
  if (session.status === "unauthenticated" || session.status === "unconfigured") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.status === "forbidden") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const catalog = await getPricingCatalog();
  return NextResponse.json({ catalog });
}

export async function PUT(request: Request) {
  const session = await getVerifiedAdminSession();
  if (session.status === "unauthenticated" || session.status === "unconfigured") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.status === "forbidden") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = catalogSchema.safeParse(body?.catalog ?? body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid pricing data.", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const cleanCatalog = mergePricingCatalog(parsed.data);
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase.from("site_settings").upsert(
    {
      key: PRICING_CATALOG_KEY,
      value: cleanCatalog,
      is_public: true,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "key" }
  );

  if (error) {
    console.error("[admin/pricing PUT]", error.message);
    return NextResponse.json(
      { error: "Failed to save pricing settings." },
      { status: 500 }
    );
  }

  revalidatePath("/pricing");
  revalidatePath("/social-media-management");
  revalidatePath("/paid-advertising");

  return NextResponse.json({ ok: true, catalog: cleanCatalog });
}
