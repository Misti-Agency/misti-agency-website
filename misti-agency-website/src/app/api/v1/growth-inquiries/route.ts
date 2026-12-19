import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { sendTransactionalEmail, escapeHtml } from "@/lib/email/mailer";
import { resolveAuthoritativePlanPrice } from "@/lib/services/pricing-catalog";

const growthInquirySchema = z.object({
  inquiryType: z.enum(["social-media", "paid-ads"]),
  currency: z.enum(["INR", "USD"]).optional().default("INR"),
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(160),
  phone: z.string().trim().min(7, "Please enter a valid phone/WhatsApp number").max(30),
  country: z.string().trim().min(2).max(80).default("India"),
  businessName: z.string().trim().min(2, "Please enter your business name").max(140),
  planId: z.string().trim().min(2).max(80),
  socialOrWebsiteUrl: z.string().trim().max(300).optional().default(""),
  monthlyAdBudget: z.string().trim().max(120).optional().default(""),
  hasRawAssetsOrAdAccount: z.boolean().refine((v) => v === true, {
    message: "Please confirm the policy acknowledgement before submitting.",
  }),
  goals: z.string().trim().min(10, "Please share a short summary of your goals").max(3000),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = growthInquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ||
          "Please check all required fields.",
      },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const resolved = await resolveAuthoritativePlanPrice({
    planId: d.planId,
    billingPeriod: "monthly",
    currency: d.currency,
  });

  const formattedFee = resolved
    ? d.currency === "USD"
      ? `$${resolved.amountMajor.toLocaleString("en-US")}`
      : `₹${resolved.amountMajor.toLocaleString("en-IN")}`
    : null;

  const isAds = d.inquiryType === "paid-ads";
  const planTitle =
    resolved && formattedFee
      ? `${resolved.planName} (${formattedFee}/month)`
      : d.planId === "custom-quote"
        ? "Custom Quotation"
        : d.planId;

  const requiredService = isAds
    ? `Paid Advertising Management — ${planTitle}`
    : `Social Media Management — ${planTitle}`;

  const budgetRange = isAds
    ? `Mgmt Fee: ${formattedFee ? `${formattedFee}/mo` : "Custom"} | Separate Client Meta Ad Budget: ${d.monthlyAdBudget || "To be discussed"}`
    : formattedFee
      ? `${formattedFee}/month`
      : "Custom Quotation";

  const descriptionLines = [
    `Business / Brand: ${d.businessName}`,
    `Inquiry Type: ${isAds ? "Paid Advertising Management" : "Social Media Management"}`,
    `Preferred Currency: ${d.currency}${resolved && d.currency === "USD" ? ` (Live FX: 1 USD = ₹${resolved.appliedUsdRate.toFixed(2)})` : ""}`,
    `Selected Plan: ${planTitle}`,
    isAds
      ? `Estimated Separate Meta Ad Budget (Client Paid): ${d.monthlyAdBudget || "Not specified"}`
      : "Client confirmed: Will supply raw videos, photos & business info (shooting excluded).",
    isAds
      ? "Client confirmed: Ad spend is separate & paid via client-owned Meta Ad Account; no guaranteed results."
      : "Client confirmed: Monthly advance payment, deliverable caps & no guaranteed followers/sales.",
    "",
    "Client Goals & Details:",
    d.goals,
  ].join("\n");

  const supabase = createAdminSupabaseClient();
  const { data: inserted, error } = await supabase
    .from("project_inquiries")
    .insert({
      name: d.name,
      email: d.email,
      country: d.country || "India",
      phone: d.phone,
      required_service: requiredService,
      description: descriptionLines,
      budget_range: budgetRange,
      expected_timeline: "Monthly Retainer — Immediate Start",
      reference_links: d.socialOrWebsiteUrl || null,
      status: "new",
    })
    .select("id")
    .single();

  if (error) {
    console.error("[growth-inquiries POST]", error.message);
    return NextResponse.json(
      { error: "Unable to submit your inquiry right now. Please try again." },
      { status: 500 }
    );
  }

  const adminEmail =
    process.env.ADMIN_ALLOWED_EMAIL?.trim() || "agencymisti@gmail.com";

  await sendTransactionalEmail({
    to: adminEmail,
    replyTo: d.email,
    subject: `[MISTI AGENCY] New ${isAds ? "Paid Ads" : "Social Media"} Inquiry — ${d.businessName}`,
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111111;">
        <h2 style="margin-bottom:8px;">New ${isAds ? "Paid Advertising" : "Social Media Management"} Inquiry</h2>
        <p><strong>Client:</strong> ${escapeHtml(d.name)} (${escapeHtml(d.email)})</p>
        <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(d.phone)}</p>
        <p><strong>Business:</strong> ${escapeHtml(d.businessName)} (${escapeHtml(d.country)})</p>
        <p><strong>Selected Plan:</strong> ${escapeHtml(planTitle)}</p>
        ${isAds ? `<p><strong>Separate Client Meta Ad Budget:</strong> ${escapeHtml(d.monthlyAdBudget || "To be discussed")}</p>` : ""}
        ${d.socialOrWebsiteUrl ? `<p><strong>Profile / Website:</strong> ${escapeHtml(d.socialOrWebsiteUrl)}</p>` : ""}
        <p><strong>Goals & Requirements:</strong></p>
        <pre style="white-space:pre-wrap;background:#F5F7FA;padding:12px;border-radius:6px;">${escapeHtml(d.goals)}</pre>
      </div>
    `,
  });

  return NextResponse.json({ ok: true, id: inserted.id }, { status: 201 });
}
