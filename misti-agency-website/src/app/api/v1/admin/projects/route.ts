import { NextResponse } from "next/server";
import { z } from "zod";
import { getVerifiedAdminSession } from "@/lib/auth/session";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const createProjectSchema = z.object({
  client_id: z.string().regex(UUID_RE, "Select a valid client"),
  title: z.string().trim().min(2).max(160),
  service_category: z.string().trim().max(80).optional().nullable(),
  description: z.string().trim().max(4000).optional().nullable(),
  status: z
    .enum(["onboarding", "in_progress", "review", "completed", "on_hold", "cancelled"])
    .default("onboarding"),
  progress_percent: z.number().int().min(0).max(100).default(0),
  start_date: z.string().max(20).optional().nullable(),
  target_date: z.string().max(20).optional().nullable(),
});

export async function POST(request: Request) {
  const session = await getVerifiedAdminSession();
  if (session.status === "unauthenticated" || session.status === "unconfigured") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.status === "forbidden") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check project fields.", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const supabase = createAdminSupabaseClient();
  const { data, error } = await supabase
    .from("projects")
    .insert({
      client_id: d.client_id,
      title: d.title,
      service_category: d.service_category || null,
      description: d.description || null,
      status: d.status,
      progress_percent: d.progress_percent,
      start_date: d.start_date ? d.start_date : null,
      target_date: d.target_date ? d.target_date : null,
    })
    .select(
      "id, client_id, title, service_category, description, status, progress_percent, start_date, target_date, created_at"
    )
    .single();

  if (error) {
    console.error("[admin/projects POST]", error.message);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }

  return NextResponse.json({ project: data }, { status: 201 });
}
