import { NextResponse } from "next/server";
import { couponValidateSchema } from "@/lib/validators/forms";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`coupon:${ip}`, 20, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many coupon attempts. Please wait a few minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = couponValidateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide a valid coupon code and pricing plan." },
        { status: 400 }
      );
    }

    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.SUPABASE_SERVICE_ROLE_KEY
    ) {
      return NextResponse.json(
        { error: "Database connection required to validate coupons." },
        { status: 503 }
      );
    }

    const supabase = createAdminSupabaseClient();
    const code = parsed.data.code.toUpperCase();

    const [{ data: plan }, { data: coupon }] = await Promise.all([
      supabase
        .from("pricing_plans")
        .select("id, name, price_minor, currency_code, is_active")
        .eq("id", parsed.data.plan_id)
        .eq("is_active", true)
        .maybeSingle(),
      supabase
        .from("coupons")
        .select("*")
        .eq("code", code)
        .eq("is_active", true)
        .maybeSingle(),
    ]);

    if (!plan) {
      return NextResponse.json(
        { error: "Selected pricing plan was not found." },
        { status: 404 }
      );
    }

    if (!coupon) {
      return NextResponse.json(
        { error: "Invalid or inactive coupon code." },
        { status: 404 }
      );
    }

    const now = new Date();
    if (coupon.starts_at && new Date(coupon.starts_at) > now) {
      return NextResponse.json(
        { error: "This coupon is not active yet." },
        { status: 400 }
      );
    }
    if (coupon.expires_at && new Date(coupon.expires_at) < now) {
      return NextResponse.json(
        { error: "This coupon has expired." },
        { status: 400 }
      );
    }
    if (
      coupon.max_redemptions !== null &&
      coupon.redemptions_count >= coupon.max_redemptions
    ) {
      return NextResponse.json(
        { error: "This coupon has reached its redemption limit." },
        { status: 400 }
      );
    }
    if (plan.price_minor < coupon.min_order_minor) {
      return NextResponse.json(
        { error: "This plan does not meet the minimum order value for this coupon." },
        { status: 400 }
      );
    }

    const discountMinor =
      coupon.discount_type === "percentage"
        ? Math.min(
            plan.price_minor,
            Math.round((plan.price_minor * Number(coupon.discount_value)) / 100)
          )
        : Math.min(plan.price_minor, Number(coupon.discount_value));

    const finalMinor = Math.max(0, plan.price_minor - discountMinor);

    return NextResponse.json({
      valid: true,
      code: coupon.code,
      currency_code: plan.currency_code,
      subtotal_minor: plan.price_minor,
      discount_minor: discountMinor,
      final_minor: finalMinor,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to validate coupon right now." },
      { status: 400 }
    );
  }
}
