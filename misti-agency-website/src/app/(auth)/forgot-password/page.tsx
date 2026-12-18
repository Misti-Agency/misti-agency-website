"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const supabase = createClient();
    if (!supabase) {
      setError("Supabase credentials are not configured yet.");
      setLoading(false);
      return;
    }

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      }
    );

    if (resetError) {
      setError(resetError.message);
    } else {
      setSuccess(
        "If an account exists for that email, a password reset link has been sent."
      );
    }
    setLoading(false);
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
        Account Recovery
      </p>
      <h1 className="mt-2 text-2xl font-bold text-[#111111]">
        Reset your password
      </h1>
      <p className="mt-1 text-sm text-[#4B5563]">
        Enter your registered email address to receive a recovery link.
      </p>

      {success && (
        <div className="mt-5 flex items-start gap-2.5 rounded-[8px] border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <p>{success}</p>
        </div>
      )}

      {error && (
        <div className="mt-5 flex items-start gap-2.5 rounded-[8px] border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-[8px] border border-[#D9D9D9] px-3.5 py-2.5 text-sm focus:border-[#009DFF] focus:outline-none"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={loading}
          className="w-full"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending link...
            </>
          ) : (
            "Send Reset Link"
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#4B5563]">
        Remember your password?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#0C85D0] hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
