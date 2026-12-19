"use client";

import { useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.29V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4.01-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4.01 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
      />
    </svg>
  );
}

export function OAuthButtons({ mode }: { mode: "login" | "register" }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGoogleAuth() {
    setError(null);
    setIsLoading(true);

    const supabase = createClient();
    if (!supabase) {
      setError("Authentication service is not configured right now.");
      setIsLoading(false);
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const rawNext = params.get("next");
    const safeNext =
      rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//")
        ? rawNext
        : "/dashboard";

    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`,
      },
    });

    if (oauthError) {
      setError(`Google sign-in failed: ${oauthError.message}`);
      setIsLoading(false);
    }
  }

  return (
    <div className="mt-6">
      {error && (
        <div className="mb-4 flex items-start gap-2.5 rounded-[8px] border border-red-200 bg-red-50 p-3 text-xs text-red-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <p>{error}</p>
        </div>
      )}

      <button
        type="button"
        disabled={isLoading}
        onClick={handleGoogleAuth}
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-[8px] border border-[#D9D9D9] bg-white px-4 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F5F7FA] disabled:pointer-events-none disabled:opacity-60 cursor-pointer"
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-[#009DFF]" />
        ) : (
          <GoogleIcon />
        )}
        <span>Continue with Google</span>
      </button>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#D9D9D9]" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-white px-3 text-[#4B5563]">
            {mode === "login"
              ? "Or sign in with email"
              : "Or register with email"}
          </span>
        </div>
      </div>
    </div>
  );
}
