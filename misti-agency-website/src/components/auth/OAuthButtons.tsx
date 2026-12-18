"use client";

import { useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type SupportedProvider = "google" | "azure" | "github" | "linkedin_oidc";

interface ProviderItem {
  id: SupportedProvider;
  label: string;
  scopes?: string;
}

const PROVIDERS: ProviderItem[] = [
  { id: "google", label: "Google" },
  { id: "azure", label: "Microsoft", scopes: "email" },
  { id: "github", label: "GitHub" },
  { id: "linkedin_oidc", label: "LinkedIn" },
];

function ProviderIcon({ id }: { id: SupportedProvider }) {
  switch (id) {
    case "google":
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
    case "azure":
      return (
        <svg viewBox="0 0 21 21" className="h-4 w-4" aria-hidden="true">
          <rect x="1" y="1" width="9" height="9" fill="#F25022" />
          <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
          <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
          <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#111111]" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
        </svg>
      );
    case "linkedin_oidc":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#0A66C2]" aria-hidden="true">
          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
        </svg>
      );
  }
}

export function OAuthButtons({ mode }: { mode: "login" | "register" }) {
  const [activeProvider, setActiveProvider] =
    useState<SupportedProvider | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleOAuth(provider: ProviderItem) {
    setError(null);
    setActiveProvider(provider.id);

    const supabase = createClient();
    if (!supabase) {
      setError(
        "Supabase credentials are not configured in .env.local yet. Connect Supabase and enable OAuth providers to sign in with " +
          provider.label +
          "."
      );
      setActiveProvider(null);
      return;
    }

    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: provider.id,
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        ...(provider.scopes ? { scopes: provider.scopes } : {}),
      },
    });

    if (oauthError) {
      setError(
        `${provider.label} sign-in failed: ${oauthError.message}. Ensure ${provider.label} is enabled in Supabase Authentication → Providers.`
      );
      setActiveProvider(null);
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

      <div className="grid grid-cols-2 gap-2.5">
        {PROVIDERS.map((provider) => {
          const isLoading = activeProvider === provider.id;
          return (
            <button
              key={provider.id}
              type="button"
              disabled={activeProvider !== null}
              onClick={() => handleOAuth(provider)}
              className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#D9D9D9] bg-white px-3 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F5F7FA] disabled:pointer-events-none disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#009DFF]" />
              ) : (
                <ProviderIcon id={provider.id} />
              )}
              <span>{provider.label}</span>
            </button>
          );
        })}
      </div>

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
