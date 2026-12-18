import { NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const ticketSchema = z.object({
  subject: z.string().trim().min(4).max(160),
  message: z.string().trim().min(10).max(3000),
  priority: z.enum(["low", "normal", "high", "urgent"]).default("normal"),
});

export async function POST(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Auth not configured" }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = ticketSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid ticket details" }, { status: 400 });
  }

  const { error } = await supabase.from("support_tickets").insert({
    client_id: user.id,
    subject: parsed.data.subject,
    message: parsed.data.message,
    priority: parsed.data.priority,
    status: "open",
  });

  if (error) {
    return NextResponse.json({ error: "Unable to create ticket" }, { status: 500 });
  }

  return NextResponse.json(
    { message: "Support ticket submitted successfully." },
    { status: 201 }
  );
}
