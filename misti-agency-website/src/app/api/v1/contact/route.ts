import { NextResponse } from "next/server";
import { contactMessageSchema } from "@/lib/validators/forms";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { sendTransactionalEmail, escapeHtml } from "@/lib/email/mailer";
import { getPublicContactSettings } from "@/lib/services/settings";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many messages sent. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = await request.json();
    const parsed = contactMessageSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.SUPABASE_SERVICE_ROLE_KEY
    ) {
      return NextResponse.json(
        {
          error:
            "Database is not connected yet. Configure Supabase environment variables to store messages.",
        },
        { status: 503 }
      );
    }

    const supabase = createAdminSupabaseClient();
    const data = parsed.data;

    const { error } = await supabase.from("contact_messages").insert({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      status: "unread",
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to send your message right now." },
        { status: 500 }
      );
    }

    const contactSettings = await getPublicContactSettings();
    const adminRecipient =
      contactSettings.business_email || process.env.EMAIL_FROM_ADDRESS;

    if (adminRecipient) {
      await sendTransactionalEmail({
        to: adminRecipient,
        replyTo: data.email,
        subject: `Contact Message — ${data.subject}`,
        html: `
          <h2>New Contact Form Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
          <p><strong>Message:</strong><br/>${escapeHtml(data.message).replaceAll("\n", "<br/>")}</p>
        `,
      });
    }

    return NextResponse.json(
      { message: "Thank you. Your message has been received by MISTI AGENCY." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
