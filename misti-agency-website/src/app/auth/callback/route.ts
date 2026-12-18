import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next") ?? "/dashboard";

  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
  const isLocal =
    !forwardedHost ||
    forwardedHost.startsWith("localhost") ||
    forwardedHost.startsWith("127.0.0.1");
  const baseUrl = !isLocal
    ? `${forwardedProto}://${forwardedHost}`
    : process.env.NEXT_PUBLIC_APP_URL || requestUrl.origin;

  const safeNext = next.startsWith("/") ? next : "/dashboard";

  if (code) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) {
        console.error("OAuth callback error:", error.message);
        return NextResponse.redirect(`${baseUrl}/login?error=oauth_failed`);
      }
    }
  }

  return NextResponse.redirect(`${baseUrl}${safeNext}`);
}
