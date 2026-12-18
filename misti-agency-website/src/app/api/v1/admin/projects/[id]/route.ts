import { NextResponse } from "next/server";
import { z } from "zod";
import { getVerifiedAdminSession } from "@/lib/auth/session";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const updateProjectSchema = z.object({
  status: z
    .enum(["onboarding", "in_progress", "review", "completed", "on_hold", "cancelled"])
    .optional(),
  progress_percent: z.number().int().min(0).max(100).optional(),
  target_date: z.string().max(20).nullable().optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getVerifiedAdminSession();
  if (session.status === "unauthenticated" || session.status === "unconfigured") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.status === "forbidden") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  if (!UUID_RE.test(id)) {
    return NextResponse.json({ error: "Invalid project ID" }, { status: 400 });
  }

  const body = await request.json().catch(() => null);
  const parsed = updateProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid project update" }, { status: 400 });
  }

  const updates: Record<string, string | number | null> = {
    updated_at: new Date().toISOString(),
  };
  if (parsed.data.status !== undefined) updates.status = parsed.data.status;
  if (parsed.data.progress_percent !== undefined) {
    updates.progress_percent = parsed.data.progress_percent;
  }
  if (parsed.data.target_date !== undefined) {
    updates.target_date = parsed.data.target_date ? parsed.data.target_date : null;
  }

  const supabase = createAdminSupabaseClient();
  const { data, error } = await supabase
    .from("projects")
    .update(updates)
    .eq("id", id)
    .select("id, status, progress_percent, target_date")
    .single();

  if (error) {
    console.error("[admin/projects PATCH]", error.message);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }

  return NextResponse.json({ project: data });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getVerifiedAdminSession();
  if (session.status === "unauthenticated" || session.status === "unconfigured") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.status === "forbidden") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  if (!UUID_RE.test(id)) {
    return NextResponse.json({ error: "Invalid project ID" }, { status: 400 });
  }

  const supabase = createAdminSupabaseClient();
  const { error } = await supabase.from("projects").delete().eq("id", id);

  if (error) {
    console.error("[admin/projects DELETE]", error.message);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
