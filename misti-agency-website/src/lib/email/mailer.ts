import nodemailer from "nodemailer";

interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}

/**
 * Supports free Gmail SMTP (via nodemailer + App Password) first,
 * and falls back to Resend HTTP API if configured.
 * Safely skips sending if no credentials are set yet.
 */
export async function sendTransactionalEmail(
  params: SendEmailParams
): Promise<{ sent: boolean; skipped?: boolean; error?: string }> {
  const fromName = process.env.EMAIL_FROM_NAME || "MISTI AGENCY";
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "").trim();

  if (gmailUser && gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      await transporter.sendMail({
        from: `"${fromName.replaceAll('"', "")}" <${gmailUser}>`,
        to: params.to,
        replyTo: params.replyTo,
        subject: params.subject,
        html: params.html,
      });

      return { sent: true };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Gmail SMTP delivery failed";
      console.error("[mailer] Gmail SMTP error:", message);
      return { sent: false, error: message };
    }
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromAddress = process.env.EMAIL_FROM_ADDRESS?.trim();

  if (!apiKey || !fromAddress) {
    return { sent: false, skipped: true };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `${fromName} <${fromAddress}>`,
        to: Array.isArray(params.to) ? params.to : [params.to],
        subject: params.subject,
        html: params.html,
        reply_to: params.replyTo,
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("[mailer] Resend API error:", text);
      return { sent: false, error: text };
    }

    return { sent: true };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Email delivery failed";
    console.error("[mailer] Resend delivery error:", message);
    return { sent: false, error: message };
  }
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
