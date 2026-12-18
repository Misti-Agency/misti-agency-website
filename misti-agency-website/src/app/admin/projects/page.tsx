import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import {
  AdminProjectsManager,
  type ClientOption,
  type ProjectItem,
} from "@/components/admin/AdminProjectsManager";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const supabase = createAdminSupabaseClient();

  const [{ data: profileRows }, { data: projectRows }] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, full_name, email")
      .order("created_at", { ascending: false }),
    supabase
      .from("projects")
      .select(
        "id, client_id, title, service_category, description, status, progress_percent, start_date, target_date, created_at, client:profiles(full_name, email)"
      )
      .order("created_at", { ascending: false }),
  ]);

  const clients: ClientOption[] = (profileRows ?? []).map((u) => ({
    id: String(u.id),
    label: `${u.full_name || "User"} (${u.email})`,
  }));

  const projects: ProjectItem[] = (projectRows ?? []).map((row) => {
    const clientObj = Array.isArray(row.client) ? row.client[0] : row.client;
    const c = clientObj as { full_name?: string; email?: string } | null;
    return {
      id: String(row.id),
      client_id: String(row.client_id),
      client_name: c?.full_name || "Client",
      client_email: c?.email || "",
      title: String(row.title),
      service_category: row.service_category ? String(row.service_category) : null,
      description: row.description ? String(row.description) : null,
      status: row.status as ProjectItem["status"],
      progress_percent: Number(row.progress_percent ?? 0),
      start_date: row.start_date ? String(row.start_date) : null,
      target_date: row.target_date ? String(row.target_date) : null,
      created_at: String(row.created_at),
    };
  });

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Projects Manager
        </h1>
        <p className="text-sm text-slate-600">
          Assign new projects and update progress shown in each client&apos;s dashboard.
        </p>
      </div>
      <AdminProjectsManager clients={clients} initialProjects={projects} />
    </div>
  );
}
