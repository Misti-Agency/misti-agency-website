import { createPublicSupabaseClient } from "@/lib/supabase/public";
import {
  DEFAULT_PRICING_CATALOG,
  computeYearlyInr,
  type PricingCatalog,
} from "@/lib/data/pricing-catalog";

export const PRICING_CATALOG_KEY = "pricing_catalog";

export function mergePricingCatalog(
  raw: Partial<PricingCatalog> | null | undefined
): PricingCatalog {
  if (!raw || typeof raw !== "object") {
    return DEFAULT_PRICING_CATALOG;
  }

  return {
    yearlyDiscountPercent:
      typeof raw.yearlyDiscountPercent === "number" &&
      raw.yearlyDiscountPercent >= 0 &&
      raw.yearlyDiscountPercent <= 50
        ? raw.yearlyDiscountPercent
        : DEFAULT_PRICING_CATALOG.yearlyDiscountPercent,
    usdExchangeRate:
      typeof raw.usdExchangeRate === "number" && raw.usdExchangeRate > 0
        ? raw.usdExchangeRate
        : DEFAULT_PRICING_CATALOG.usdExchangeRate,
    projectPlans:
      Array.isArray(raw.projectPlans) && raw.projectPlans.length > 0
        ? raw.projectPlans
        : DEFAULT_PRICING_CATALOG.projectPlans,
    subscriptionPlans:
      Array.isArray(raw.subscriptionPlans) && raw.subscriptionPlans.length > 0
        ? raw.subscriptionPlans
        : DEFAULT_PRICING_CATALOG.subscriptionPlans,
    serviceCategories:
      Array.isArray(raw.serviceCategories) && raw.serviceCategories.length > 0
        ? raw.serviceCategories
        : DEFAULT_PRICING_CATALOG.serviceCategories,
    socialMediaPlans:
      Array.isArray(raw.socialMediaPlans) && raw.socialMediaPlans.length > 0
        ? raw.socialMediaPlans
        : DEFAULT_PRICING_CATALOG.socialMediaPlans,
    paidAdsPlans:
      Array.isArray(raw.paidAdsPlans) && raw.paidAdsPlans.length > 0
        ? raw.paidAdsPlans
        : DEFAULT_PRICING_CATALOG.paidAdsPlans,
    addons:
      Array.isArray(raw.addons) && raw.addons.length > 0
        ? raw.addons
        : DEFAULT_PRICING_CATALOG.addons,
  };
}

export async function getPricingCatalog(): Promise<PricingCatalog> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return DEFAULT_PRICING_CATALOG;

  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", PRICING_CATALOG_KEY)
    .eq("is_public", true)
    .maybeSingle();

  if (error || !data?.value) {
    return DEFAULT_PRICING_CATALOG;
  }

  return mergePricingCatalog(data.value as Partial<PricingCatalog>);
}

export interface AuthoritativePriceResult {
  planId: string;
  planName: string;
  category: "project" | "subscription" | "social-media" | "paid-ads" | "service";
  billingPeriod: "one-time" | "monthly" | "yearly";
  currency: "INR" | "USD";
  amountMajor: number;
  amountMinor: number;
  requiresCustomQuote: boolean;
  discountAppliedPercent: number;
  razorpayConfigured: boolean;
}

/**
 * Authoritative server-side price resolver.
 * Checkout / Razorpay order creation must ALWAYS call this on the server
 * and never trust client-supplied prices.
 */
export async function resolveAuthoritativePlanPrice(params: {
  planId: string;
  billingPeriod?: "one-time" | "monthly" | "yearly";
  currency?: "INR" | "USD";
}): Promise<AuthoritativePriceResult | null> {
  const catalog = await getPricingCatalog();
  const currency: "INR" | "USD" = params.currency === "USD" ? "USD" : "INR";
  const razorpayConfigured = Boolean(
    process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  );

  const convertMajor = (inr: number) =>
    currency === "USD"
      ? Math.max(1, Math.round(inr / catalog.usdExchangeRate))
      : Math.round(inr);

  const projectPlan = catalog.projectPlans.find((p) => p.id === params.planId);
  if (projectPlan) {
    if (projectPlan.startingPriceInr === null) {
      return {
        planId: projectPlan.id,
        planName: projectPlan.name,
        category: "project",
        billingPeriod: "one-time",
        currency,
        amountMajor: 0,
        amountMinor: 0,
        requiresCustomQuote: true,
        discountAppliedPercent: 0,
        razorpayConfigured,
      };
    }
    const major = convertMajor(projectPlan.startingPriceInr);
    return {
      planId: projectPlan.id,
      planName: projectPlan.name,
      category: "project",
      billingPeriod: "one-time",
      currency,
      amountMajor: major,
      amountMinor: major * 100,
      requiresCustomQuote: false,
      discountAppliedPercent: 0,
      razorpayConfigured,
    };
  }

  const subPlan = catalog.subscriptionPlans.find((p) => p.id === params.planId);
  if (subPlan) {
    const isYearly = params.billingPeriod === "yearly";
    const inr = isYearly
      ? computeYearlyInr(subPlan.monthlyPriceInr, catalog.yearlyDiscountPercent)
      : subPlan.monthlyPriceInr;
    const major = convertMajor(inr);
    return {
      planId: subPlan.id,
      planName: subPlan.name,
      category: "subscription",
      billingPeriod: isYearly ? "yearly" : "monthly",
      currency,
      amountMajor: major,
      amountMinor: major * 100,
      requiresCustomQuote: false,
      discountAppliedPercent: isYearly ? catalog.yearlyDiscountPercent : 0,
      razorpayConfigured,
    };
  }

  const smmPlan = catalog.socialMediaPlans.find((p) => p.id === params.planId);
  if (smmPlan) {
    const major = convertMajor(smmPlan.monthlyPriceInr);
    return {
      planId: smmPlan.id,
      planName: `Social Media Management — ${smmPlan.name}`,
      category: "social-media",
      billingPeriod: "monthly",
      currency,
      amountMajor: major,
      amountMinor: major * 100,
      requiresCustomQuote: false,
      discountAppliedPercent: 0,
      razorpayConfigured,
    };
  }

  const adsPlan = catalog.paidAdsPlans.find((p) => p.id === params.planId);
  if (adsPlan) {
    const major = convertMajor(adsPlan.monthlyPriceInr);
    return {
      planId: adsPlan.id,
      planName: `Paid Advertising — ${adsPlan.name}`,
      category: "paid-ads",
      billingPeriod: "monthly",
      currency,
      amountMajor: major,
      amountMinor: major * 100,
      requiresCustomQuote: false,
      discountAppliedPercent: 0,
      razorpayConfigured,
    };
  }

  for (const cat of catalog.serviceCategories) {
    const svc = cat.items.find((i) => i.id === params.planId);
    if (svc) {
      const major = convertMajor(svc.startingPriceInr);
      return {
        planId: svc.id,
        planName: `${cat.category} — ${svc.name}`,
        category: "service",
        billingPeriod: svc.billing,
        currency,
        amountMajor: major,
        amountMinor: major * 100,
        requiresCustomQuote: false,
        discountAppliedPercent: 0,
        razorpayConfigured,
      };
    }
  }

  return null;
}
