import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { requireClientAuth } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ButtonLink } from "@/components/ui/Button";

export default async function ClientProjectsPage() {
  const { user } = await requireClientAuth();
  const supabase = await createServerSupabaseClient();

  const { data: projects } = await supabase!
    .from("projects")
    .select("id, title, service_category, status, progress_percent, target_date")
    .eq("client_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">My Projects</h1>
          <p className="mt-1 text-sm text-[#4B5563]">
            Live delivery status and milestone tracking for your projects.
          </p>
        </div>
        <ButtonLink href="/quote" variant="primary" size="sm">
          New Project Inquiry
        </ButtonLink>
      </div>

      {!projects || projects.length === 0 ? (
        <div className="rounded-[12px] border border-dashed border-[#D9D9D9] bg-white p-10 text-center">
          <p className="text-base font-bold text-[#111111]">No projects found</p>
          <p className="mt-1 text-sm text-[#4B5563]">
            Your assigned MISTI AGENCY projects will appear here once initiated.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/dashboard/projects/${project.id}`}
              className="rounded-[12px] border border-[#D9D9D9] bg-white p-6 transition-colors hover:border-[#009DFF]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-[#009DFF]/10 px-2.5 py-0.5 text-xs font-semibold uppercase text-[#0C85D0]">
                  {project.status.replaceAll("_", " ")}
                </span>
                {project.target_date && (
                  <span className="text-xs text-[#4B5563]">
                    Target: {project.target_date}
                  </span>
                )}
              </div>
              <h2 className="mt-3 text-lg font-bold text-[#111111]">
                {project.title}
              </h2>
              <div className="mt-4">
                <div className="flex justify-between text-xs font-medium text-[#4B5563]">
                  <span>Progress</span>
                  <span className="tabular-nums font-semibold text-[#111111]">
                    {project.progress_percent}%
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F5F7FA]">
                  <div
                    className="h-full bg-[#009DFF]"
                    style={{ width: `${project.progress_percent}%` }}
                  />
                </div>
              </div>
              <p className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0C85D0]">
                View milestones
                <ArrowRight className="h-3.5 w-3.5" />
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
