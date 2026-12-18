import type { Metadata } from "next";
import { requireAdminAuth } from "@/lib/auth/session";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { AdminNav } from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel | MISTI AGENCY",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await requireAdminAuth();
  const supabase = createAdminSupabaseClient();

  const [{ count: unreadMessages }, { count: newInquiries }] = await Promise.all([
    supabase
      .from("contact_messages")
      .select("id", { count: "exact", head: true })
      .eq("status", "unread"),
    supabase
      .from("project_inquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <AdminNav
        adminEmail={profile.email}
        unreadMessages={unreadMessages ?? 0}
        newInquiries={newInquiries ?? 0}
      />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
