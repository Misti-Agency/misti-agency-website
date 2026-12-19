import { NextResponse } from "next/server";
import { z } from "zod";
import { resolveAuthoritativePlanPrice } from "@/lib/services/pricing-catalog";

const quotePriceSchema = z.object({
  planId: z.string().trim().min(2).max(80),
  billingPeriod: z.enum(["one-time", "monthly", "yearly"]).optional(),
  currency: z.enum(["INR", "USD"]).optional(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = quotePriceSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid plan parameters." },
      { status: 400 }
    );
  }

  const resolved = await resolveAuthoritativePlanPrice(parsed.data);
  if (!resolved) {
    return NextResponse.json(
      { error: "Requested pricing plan was not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ pricing: resolved });
}
