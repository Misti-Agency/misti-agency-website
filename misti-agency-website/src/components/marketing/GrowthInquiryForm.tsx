"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import type { CurrencyCode } from "@/lib/hooks/useCurrency";

interface PlanOption {
  id: string;
  label: string;
}

interface GrowthInquiryFormProps {
  inquiryType: "social-media" | "paid-ads";
  plans: PlanOption[];
  defaultPlanId?: string;
  currency?: CurrencyCode;
}

const INR_AD_BUDGETS = [
  "₹5,000 – ₹10,000 / month",
  "₹10,000 – ₹25,000 / month",
  "₹25,000 – ₹50,000 / month",
  "₹50,000 – ₹1,00,000 / month",
  "₹1,00,000+ / month",
];

const USD_AD_BUDGETS = [
  "$100 – $250 / month",
  "$250 – $500 / month",
  "$500 – $1,000 / month",
  "$1,000 – $2,500 / month",
  "$2,500+ / month",
];

export function GrowthInquiryForm({
  inquiryType,
  plans,
  defaultPlanId,
  currency = "INR",
}: GrowthInquiryFormProps) {
  const isAds = inquiryType === "paid-ads";
  const budgetOptions = currency === "USD" ? USD_AD_BUDGETS : INR_AD_BUDGETS;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("India");
  const [businessName, setBusinessName] = useState("");
  const [planId, setPlanId] = useState(
    defaultPlanId || plans[0]?.id || "custom-quote"
  );
  const [socialOrWebsiteUrl, setSocialOrWebsiteUrl] = useState("");
  const [monthlyAdBudget, setMonthlyAdBudget] = useState(budgetOptions[1]);
  const [confirmed, setConfirmed] = useState(false);
  const [goals, setGoals] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const activeBudget = budgetOptions.includes(monthlyAdBudget)
    ? monthlyAdBudget
    : budgetOptions[1];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/v1/growth-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          currency,
          name,
          email,
          phone,
          country,
          businessName,
          planId,
          socialOrWebsiteUrl,
          monthlyAdBudget: isAds ? activeBudget : "",
          hasRawAssetsOrAdAccount: confirmed,
          goals,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not submit your inquiry. Please try again.");
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setBusinessName("");
      setSocialOrWebsiteUrl("");
      setGoals("");
      setConfirmed(false);
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
          <div>
            <h3 className="font-heading font-bold text-base">
              {isAds ? "Paid Advertising" : "Social Media Management"} Inquiry
              Received
            </h3>
            <p className="mt-1 text-sm text-emerald-800">
              Thank you! Our team has received your requirements and will reach
              out within 24 business hours with onboarding details.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 rounded bg-[#111111] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5B6472]">
            Your Full Name *
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rahul Patel"
            className="w-full rounded-lg border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5B6472]">
            Business / Brand Name *
          </label>
          <input
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Apex Studio"
            className="w-full rounded-lg border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5B6472]">
            Email Address *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@business.com"
            className="w-full rounded-lg border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5B6472]">
            Phone / WhatsApp *
          </label>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-lg border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5B6472]">
            Country *
          </label>
          <input
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-lg border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5B6472]">
            Select {isAds ? "Paid Ads" : "Social Media"} Plan *
          </label>
          <select
            value={planId}
            onChange={(e) => setPlanId(e.target.value)}
            className="w-full rounded-lg border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          >
            {plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
            <option value="custom-quote">
              Custom Package / Multi-Platform Quote
            </option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5B6472]">
            {isAds
              ? "Website or Instagram/FB Page URL"
              : "Instagram / Facebook Handle or URL"}
          </label>
          <input
            value={socialOrWebsiteUrl}
            onChange={(e) => setSocialOrWebsiteUrl(e.target.value)}
            placeholder="https://instagram.com/yourbrand"
            className="w-full rounded-lg border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          />
        </div>
      </div>

      {isAds && (
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5B6472]">
            Planned Monthly Meta Ad Budget (Paid Directly by You to Meta) *
          </label>
          <select
            value={activeBudget}
            onChange={(e) => setMonthlyAdBudget(e.target.value)}
            className="w-full rounded-lg border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          >
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5B6472]">
          {isAds
            ? "Campaign Goals, Target Location & Offer Details *"
            : "Brand Overview, Content Goals & Any Add-Ons Needed *"}
        </label>
        <textarea
          required
          rows={4}
          value={goals}
          onChange={(e) => setGoals(e.target.value)}
          placeholder={
            isAds
              ? "Tell us about your products/services, target city/country, and whether your Meta Ad Account & Pixel are already set up..."
              : "Tell us about your brand, industry, raw photos/videos you can share, and whether you need additional reels or platforms..."
          }
          className="w-full rounded-lg border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] p-3.5 text-xs text-[#5B6472] cursor-pointer">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#009DFF]"
        />
        <span>
          {isAds
            ? "I understand that Meta advertising spend is completely separate from MISTI AGENCY's monthly management fee and is billed directly through my own Meta Ad Account. I also understand that MISTI AGENCY does not guarantee specific followers, leads, or sales results."
            : "I understand that I will supply raw videos, photos, and business information (on-location shooting is not included), monthly plans are billed in advance, and MISTI AGENCY does not guarantee specific followers, viral reach, or sales."}
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded bg-[#111111] px-6 py-3 text-sm font-semibold text-white hover:bg-[#222222] disabled:opacity-60 transition cursor-pointer"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting
          ? "Submitting Inquiry..."
          : isAds
            ? "Submit Paid Advertising Inquiry"
            : "Submit Social Media Inquiry"}
      </button>
    </form>
  );
}
