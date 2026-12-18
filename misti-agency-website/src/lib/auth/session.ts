import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company_name: string | null;
  country: string | null;
  role_slug: string;
}

const ADMIN_ROLES = new Set(["super_admin", "admin"]);

export const ALLOWED_ADMIN_EMAIL = (
  process.env.ADMIN_ALLOWED_EMAIL || "agencymisti@gmail.com"
)
  .trim()
  .toLowerCase();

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

export async function getVerifiedAdminSession() {
  const supabase = await createServerSupabaseClient();
  if (
    !supabase ||
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    return { status: "unconfigured" as const, user: null, profile: null };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { status: "unauthenticated" as const, user: null, profile: null };
  }

  const adminSb = createAdminSupabaseClient();
  const { data: profileRow } = await adminSb
    .from("profiles")
    .select("id, full_name, email, phone, company_name, country, role:roles(slug)")
    .eq("id", user.id)
    .maybeSingle();

  const roleObj = Array.isArray(profileRow?.role)
    ? profileRow?.role[0]
    : profileRow?.role;
  const roleSlug = (roleObj as { slug?: string } | null)?.slug || "client";
  const userEmail = (user.email || "").toLowerCase();

  const profile: UserProfile = {
    id: user.id,
    full_name: profileRow?.full_name || user.user_metadata?.full_name || "Admin",
    email: profileRow?.email || user.email || "",
    phone: profileRow?.phone || null,
    company_name: profileRow?.company_name || null,
    country: profileRow?.country || "India",
    role_slug: roleSlug,
  };

  if (userEmail !== ALLOWED_ADMIN_EMAIL || !ADMIN_ROLES.has(roleSlug)) {
    return { status: "forbidden" as const, user, profile };
  }

  return { status: "ok" as const, user, profile };
}

export async function requireAdminAuth() {
  const session = await getVerifiedAdminSession();
  if (session.status === "unconfigured") {
    redirect("/login?setup=required");
  }
  if (session.status === "unauthenticated") {
    redirect("/login?next=/admin");
  }
  if (session.status === "forbidden") {
    redirect("/dashboard");
  }
  return { user: session.user, profile: session.profile };
}
