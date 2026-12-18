import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Circle, Clock } from "lucide-react";
import { requireClientAuth } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function ClientProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { user } = await requireClientAuth();
  const supabase = await createServerSupabaseClient();

  const { data: project } = await supabase!
    .from("projects")
    .select("*")
    .eq("id", id)
    .eq("client_id", user.id)
    .maybeSingle();

  if (!project) notFound();

  const { data: milestones } = await supabase!
    .from("project_milestones")
    .select("*")
    .eq("project_id", project.id)
    .order("sort_order", { ascending: true });

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#009DFF]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to My Projects
      </Link>

      <div className="rounded-[12px] border border-[#D9D9D9] bg-white p-6">
        <span className="rounded bg-[#009DFF]/10 px-2.5 py-1 text-xs font-semibold uppercase text-[#0C85D0]">
          {project.status.replaceAll("_", " ")}
        </span>
        <h1 className="mt-3 text-2xl font-bold text-[#111111]">
          {project.title}
        </h1>
        {project.description && (
          <p className="mt-2 text-sm leading-6 text-[#4B5563]">
            {project.description}
          </p>
        )}
        <div className="mt-5">
          <div className="flex justify-between text-xs font-semibold text-[#111111]">
            <span>Overall Completion</span>
            <span className="tabular-nums">{project.progress_percent}%</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#F5F7FA]">
            <div
              className="h-full bg-[#009DFF]"
              style={{ width: `${project.progress_percent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="rounded-[12px] border border-[#D9D9D9] bg-white p-6">
        <h2 className="text-lg font-bold text-[#111111]">Project Milestones</h2>
        {!milestones || milestones.length === 0 ? (
          <p className="mt-4 text-sm text-[#4B5563]">
            Milestones will be published here as your project manager schedules
            each phase.
          </p>
        ) : (
          <div className="mt-5 space-y-4">
            {milestones.map((m) => (
              <div
                key={m.id}
                className="flex items-start gap-3 rounded-[10px] border border-[#D9D9D9] bg-[#F5F7FA] p-4"
              >
                {m.status === "completed" ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : m.status === "in_progress" ? (
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#009DFF]" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#9CA3AF]" />
                )}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#111111]">{m.title}</p>
                    {m.due_date && (
                      <span className="text-xs text-[#4B5563]">
                        Due: {m.due_date}
                      </span>
                    )}
                  </div>
                  {m.description && (
                    <p className="mt-1 text-xs text-[#4B5563]">{m.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
