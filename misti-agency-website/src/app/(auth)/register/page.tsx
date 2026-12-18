"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, UserPlus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { OAuthButtons } from "@/components/auth/OAuthButtons";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      setLoading(false);
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setError(
        "Supabase credentials are not configured in .env.local yet. Add your Supabase URL and Anon Key to enable registration."
      );
      setLoading(false);
      return;
    }

    const { error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    setSuccess(
      "Account created! Check your email inbox to verify your address, then sign in to your Client Dashboard."
    );
    setLoading(false);
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
        Client Registration
      </p>
      <h1 className="mt-2 text-2xl font-bold text-[#111111]">
        Create your account
      </h1>
      <p className="mt-1 text-sm text-[#4B5563]">
        Track project milestones, orders, and invoices securely.
      </p>

      <OAuthButtons mode="register" />

      {success && (
        <div className="mb-4 flex items-start gap-2.5 rounded-[8px] border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <p>{success}</p>
        </div>
      )}

      {error && (
        <div className="mb-4 flex items-start gap-2.5 rounded-[8px] border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
            Full Name
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-[8px] border border-[#D9D9D9] px-3.5 py-2.5 text-sm focus:border-[#009DFF] focus:outline-none"
          />
        </div>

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

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
            Password (min. 8 characters)
          </label>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a strong password"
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
              Creating account...
            </>
          ) : (
            <>
              <UserPlus className="h-4 w-4" />
              Create Account
            </>
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#4B5563]">
        Already have an account?{" "}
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
