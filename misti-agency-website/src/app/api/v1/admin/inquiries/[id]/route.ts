import { NextResponse } from "next/server";
import { z } from "zod";
import { getVerifiedAdminSession } from "@/lib/auth/session";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const updateInquirySchema = z.object({
  status: z.enum(["new", "reviewing", "quoted", "converted", "closed"]).optional(),
  internal_notes: z.string().max(4000).nullable().optional(),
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
    return NextResponse.json({ error: "Invalid inquiry ID" }, { status: 400 });
  }

  const body = await request.json().catch(() => null);
  const parsed = updateInquirySchema.safeParse(body);
  if (!parsed.success || (parsed.data.status === undefined && parsed.data.internal_notes === undefined)) {
    return NextResponse.json({ error: "Invalid inquiry update" }, { status: 400 });
  }

  const updates: { status?: string; internal_notes?: string | null } = {};
  if (parsed.data.status !== undefined) updates.status = parsed.data.status;
  if (parsed.data.internal_notes !== undefined) {
    updates.internal_notes = parsed.data.internal_notes;
  }

  const supabase = createAdminSupabaseClient();
  const { data, error } = await supabase
    .from("project_inquiries")
    .update(updates)
    .eq("id", id)
    .select("id, status, internal_notes")
    .single();

  if (error) {
    console.error("[admin/inquiries PATCH]", error.message);
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
  }

  return NextResponse.json({ inquiry: data });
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
    return NextResponse.json({ error: "Invalid inquiry ID" }, { status: 400 });
  }

  const supabase = createAdminSupabaseClient();
  const { error } = await supabase.from("project_inquiries").delete().eq("id", id);

  if (error) {
    console.error("[admin/inquiries DELETE]", error.message);
    return NextResponse.json({ error: "Failed to delete inquiry" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
