"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { UserProfile } from "@/lib/auth/session";

export function ProfileSettingsForm({ profile }: { profile: UserProfile }) {
  const router = useRouter();
  const [form, setForm] = useState({
    full_name: profile.full_name,
    phone: profile.phone || "",
    company_name: profile.company_name || "",
    country: profile.country || "India",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const res = await fetch("/api/v1/client/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const json = await res.json();

    if (!res.ok) {
      setError(json.error || "Update failed.");
    } else {
      setSuccess(json.message);
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-5 rounded-[12px] border border-[#D9D9D9] bg-white p-6"
    >
      {success && (
        <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {success}
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-900">
          <AlertCircle className="h-4 w-4 text-red-600" />
          {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold uppercase text-[#4B5563]">
          Email (Read-Only)
        </label>
        <input
          type="email"
          disabled
          value={profile.email}
          className="mt-1.5 w-full rounded-[8px] border border-[#D9D9D9] bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#4B5563]"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-[#111111]">
            Full Name
          </label>
          <input
            type="text"
            required
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            className="mt-1.5 w-full rounded-[8px] border border-[#D9D9D9] px-3.5 py-2.5 text-sm focus:border-[#009DFF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#111111]">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-1.5 w-full rounded-[8px] border border-[#D9D9D9] px-3.5 py-2.5 text-sm focus:border-[#009DFF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#111111]">
            Company Name
          </label>
          <input
            type="text"
            value={form.company_name}
            onChange={(e) => setForm({ ...form, company_name: e.target.value })}
            className="mt-1.5 w-full rounded-[8px] border border-[#D9D9D9] px-3.5 py-2.5 text-sm focus:border-[#009DFF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#111111]">
            Country
          </label>
          <input
            type="text"
            required
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            className="mt-1.5 w-full rounded-[8px] border border-[#D9D9D9] px-3.5 py-2.5 text-sm focus:border-[#009DFF] focus:outline-none"
          />
        </div>
      </div>

      <Button type="submit" variant="primary" size="sm" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Saving...
          </>
        ) : (
          "Save Changes"
        )}
      </Button>
    </form>
  );
}
