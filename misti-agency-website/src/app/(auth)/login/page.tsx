"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AlertCircle, Loader2, LogIn } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { OAuthButtons } from "@/components/auth/OAuthButtons";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    if (!supabase) {
      setError(
        "Supabase credentials are not configured in .env.local yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable authentication."
      );
      setLoading(false);
      return;
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
        Client Portal
      </p>
      <h1 className="mt-2 text-2xl font-bold text-[#111111]">Sign in</h1>
      <p className="mt-1 text-sm text-[#4B5563]">
        Access your projects, orders, invoices, and support requests.
      </p>

      <OAuthButtons mode="login" />

      {error && (
        <div className="mb-4 flex items-start gap-2.5 rounded-[8px] border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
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
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-[#0C85D0] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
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
              Signing in...
            </>
          ) : (
            <>
              <LogIn className="h-4 w-4" />
              Sign In
            </>
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#4B5563]">
        New to MISTI AGENCY?{" "}
        <Link
          href="/register"
          className="font-semibold text-[#0C85D0] hover:underline"
        >
          Create client account
        </Link>
      </p>
    </div>
  );
}
