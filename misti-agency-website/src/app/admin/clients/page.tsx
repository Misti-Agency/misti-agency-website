import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

function formatDateIST(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default async function AdminClientsPage() {
  const supabase = createAdminSupabaseClient();
  const { data } = await supabase
    .from("profiles")
    .select("id, full_name, email, phone, company_name, country, is_active, created_at, role:roles(slug, name)")
    .order("created_at", { ascending: false });

  const clients = (data ?? []).map((row) => {
    const roleObj = Array.isArray(row.role) ? row.role[0] : row.role;
    const roleSlug = (roleObj as { slug?: string } | null)?.slug || "client";
    return { ...row, role_slug: roleSlug };
  });

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Registered Clients & Users
        </h1>
        <p className="text-sm text-slate-600">
          {clients.length} total account(s) in Supabase.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone / Company</th>
              <th className="px-4 py-3">Country</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {clients.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                  No users found yet.
                </td>
              </tr>
            ) : (
              clients.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {c.full_name || "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{c.email}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    <div>{c.phone || "—"}</div>
                    {c.company_name && (
                      <div className="text-slate-400">{c.company_name}</div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{c.country || "India"}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        c.role_slug === "super_admin" || c.role_slug === "admin"
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {c.role_slug}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500" suppressHydrationWarning>
                    {formatDateIST(c.created_at)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
