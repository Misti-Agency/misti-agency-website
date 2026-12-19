import { NextResponse } from "next/server";
import { getPricingCatalog } from "@/lib/services/pricing-catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  const catalog = await getPricingCatalog();
  return NextResponse.json({ catalog });
}
