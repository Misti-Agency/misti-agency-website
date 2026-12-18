import Link from "next/link";
import { ArrowRight, FolderKanban, ShoppingBag, FileText, Bell } from "lucide-react";
import { requireClientAuth } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ButtonLink } from "@/components/ui/Button";

export default async function ClientDashboardOverview() {
  const { user, profile } = await requireClientAuth();
  const supabase = await createServerSupabaseClient();

  const [projectsRes, ordersRes, invoicesRes, notificationsRes] =
    await Promise.all([
      supabase!
        .from("projects")
        .select("id, title, status, progress_percent, target_date")
        .eq("client_id", user.id)
        .order("updated_at", { ascending: false }),
      supabase!
        .from("orders")
        .select("id", { count: "exact", head: true })
        .eq("client_id", user.id),
      supabase!
        .from("invoices")
        .select("id", { count: "exact", head: true })
        .eq("client_id", user.id),
      supabase!
        .from("notifications")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("is_read", false),
    ]);

  const projects = projectsRes.data || [];

  const stats = [
    { label: "Active Projects", value: projects.length, icon: FolderKanban, href: "/dashboard/projects" },
    { label: "Total Orders", value: ordersRes.count ?? 0, icon: ShoppingBag, href: "/dashboard/orders" },
    { label: "Invoices", value: invoicesRes.count ?? 0, icon: FileText, href: "/dashboard/invoices" },
    { label: "Unread Alerts", value: notificationsRes.count ?? 0, icon: Bell, href: "/dashboard/notifications" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">
            Welcome{profile.full_name ? `, ${profile.full_name}` : ""}
          </h1>
          <p className="mt-1 text-sm text-[#4B5563]">
            Monitor your active MISTI AGENCY projects, payments, and support requests.
          </p>
        </div>
        <ButtonLink href="/quote" variant="primary" size="sm">
          Start New Project
          <ArrowRight className="h-4 w-4" />
        </ButtonLink>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-[12px] border border-[#D9D9D9] bg-white p-5 transition-colors hover:border-[#009DFF]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                  {item.label}
                </span>
                <Icon className="h-4 w-4 text-[#009DFF]" />
              </div>
              <p className="mt-3 font-heading text-3xl font-bold tabular-nums text-[#111111]">
                {item.value}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="rounded-[12px] border border-[#D9D9D9] bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#111111]">Recent Projects</h2>
          <Link
            href="/dashboard/projects"
            className="text-xs font-semibold text-[#0C85D0] hover:underline"
          >
            View all
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="mt-6 rounded-[10px] border border-dashed border-[#D9D9D9] bg-[#F5F7FA] p-8 text-center">
            <p className="text-sm font-semibold text-[#111111]">
              No active projects yet
            </p>
            <p className="mt-1 text-xs text-[#4B5563]">
              Once your order or quotation is approved, your project milestones
              and progress appear here.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <ButtonLink href="/pricing" variant="outline" size="sm">
                View Pricing
              </ButtonLink>
              <ButtonLink href="/quote" variant="primary" size="sm">
                Request Quote
              </ButtonLink>
            </div>
          </div>
        ) : (
          <div className="mt-5 divide-y divide-[#D9D9D9]">
            {projects.slice(0, 5).map((project) => (
              <Link
                key={project.id}
                href={`/dashboard/projects/${project.id}`}
                className="flex flex-col gap-3 py-4 transition-colors hover:bg-[#F5F7FA] sm:flex-row sm:items-center sm:justify-between px-2 rounded-md"
              >
                <div>
                  <p className="font-semibold text-[#111111]">{project.title}</p>
                  <p className="text-xs uppercase tracking-wider text-[#0C85D0]">
                    {project.status.replaceAll("_", " ")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-32 overflow-hidden rounded-full bg-[#F5F7FA] border border-[#D9D9D9]">
                    <div
                      className="h-full bg-[#009DFF]"
                      style={{ width: `${project.progress_percent}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[#111111]">
                    {project.progress_percent}%
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
