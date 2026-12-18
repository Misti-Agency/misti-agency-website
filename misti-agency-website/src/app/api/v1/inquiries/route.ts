import { NextResponse } from "next/server";
import { projectInquirySchema } from "@/lib/validators/forms";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { sendTransactionalEmail, escapeHtml } from "@/lib/email/mailer";
import { getPublicContactSettings } from "@/lib/services/settings";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`inquiry:${ip}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again later." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = await request.json();
    const parsed = projectInquirySchema.safeParse(body);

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
            "Database is not connected yet. Configure Supabase environment variables to store inquiries.",
        },
        { status: 503 }
      );
    }

    const supabase = createAdminSupabaseClient();
    const data = parsed.data;

    const { data: inserted, error } = await supabase
      .from("project_inquiries")
      .insert({
        name: data.name,
        email: data.email,
        country: data.country,
        phone: data.phone || null,
        required_service: data.required_service,
        description: data.description,
        budget_range: data.budget_range,
        expected_timeline: data.expected_timeline,
        reference_links: data.reference_links || null,
        status: "new",
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Unable to save your inquiry right now. Please try again." },
        { status: 500 }
      );
    }

    // Notify configured business email (non-blocking)
    const contactSettings = await getPublicContactSettings();
    const adminRecipient =
      contactSettings.business_email || process.env.EMAIL_FROM_ADDRESS;

    if (adminRecipient) {
      await sendTransactionalEmail({
        to: adminRecipient,
        replyTo: data.email,
        subject: `New Project Inquiry — ${data.required_service} (${data.name})`,
        html: `
          <h2>New Project Inquiry Received</h2>
          <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Country:</strong> ${escapeHtml(data.country)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(data.phone || "Not provided")}</p>
          <p><strong>Service:</strong> ${escapeHtml(data.required_service)}</p>
          <p><strong>Budget:</strong> ${escapeHtml(data.budget_range)}</p>
          <p><strong>Timeline:</strong> ${escapeHtml(data.expected_timeline)}</p>
          <p><strong>Reference Links:</strong> ${escapeHtml(data.reference_links || "None")}</p>
          <p><strong>Description:</strong><br/>${escapeHtml(data.description).replaceAll("\n", "<br/>")}</p>
        `,
      });
    }

    return NextResponse.json(
      {
        id: inserted.id,
        message:
          "Your project inquiry has been submitted. Our team will review your scope and respond shortly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
