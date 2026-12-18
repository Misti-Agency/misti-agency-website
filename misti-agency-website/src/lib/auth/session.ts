import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company_name: string | null;
  country: string | null;
  role_slug: string;
}

export async function getSessionUser() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { configured: false as const, user: null, profile: null };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { configured: true as const, user: null, profile: null };
  }

  const { data: profileRow } = await supabase
    .from("profiles")
    .select("id, full_name, email, phone, company_name, country, role:roles(slug)")
    .eq("id", user.id)
    .maybeSingle();

  const roleObj = Array.isArray(profileRow?.role)
    ? profileRow?.role[0]
    : profileRow?.role;

  const profile: UserProfile = {
    id: user.id,
    full_name: profileRow?.full_name || user.user_metadata?.full_name || "",
    email: profileRow?.email || user.email || "",
    phone: profileRow?.phone || null,
    company_name: profileRow?.company_name || null,
    country: profileRow?.country || "India",
    role_slug: (roleObj as { slug?: string } | null)?.slug || "client",
  };

  return { configured: true as const, user, profile };
}

export async function requireClientAuth() {
  const session = await getSessionUser();
  if (!session.configured) {
    redirect("/login?setup=required");
  }
  if (!session.user || !session.profile) {
    redirect("/login");
  }
  return { user: session.user, profile: session.profile };
}
