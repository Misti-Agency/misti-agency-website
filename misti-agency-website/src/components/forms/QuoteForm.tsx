"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SERVICE_PILLARS } from "@/lib/data/services";
import { formatCurrencyAmount } from "@/lib/data/pricing-catalog";
import { useCurrency } from "@/lib/hooks/useCurrency";

export interface SelectedQuotePlan {
  planId: string;
  planName: string;
  category: "project" | "subscription" | "social-media" | "paid-ads" | "service";
  billingPeriod: "one-time" | "monthly" | "yearly";
  amountInr: number;
  usdRate: number;
  requiresCustomQuote: boolean;
  discountAppliedPercent: number;
}

const BUDGET_RANGES = [
  "Under ₹25,000 / < $300",
  "₹25,000 – ₹75,000 / $300 – $900",
  "₹75,000 – ₹2,00,000 / $900 – $2,500",
  "₹2,00,000 – ₹5,00,000 / $2,500 – $6,000",
  "₹5,00,000+ / $6,000+ (Enterprise)",
  "Not sure yet — need estimation",
];

const TIMELINES = [
  "Urgent (2 – 4 weeks)",
  "Standard (1 – 2 months)",
  "Medium Scope (2 – 4 months)",
  "Long-Term Partnership (4+ months)",
  "Flexible",
];

function getInitialService(
  defaultService?: string,
  selectedPlan?: SelectedQuotePlan | null
): string {
  const matchedSlug = SERVICE_PILLARS.find(
    (s) => s.slug === defaultService
  )?.name;
  if (matchedSlug) return matchedSlug;

  if (selectedPlan) {
    if (selectedPlan.requiresCustomQuote) {
      return "Multiple Services / Custom Solution";
    }
    if (
      selectedPlan.category === "social-media" ||
      selectedPlan.category === "paid-ads"
    ) {
      return (
        SERVICE_PILLARS.find((s) => s.slug === "digital-marketing")?.name ||
        SERVICE_PILLARS[1]?.name ||
        "Digital Marketing"
      );
    }
    return (
      SERVICE_PILLARS.find((s) => s.slug === "website-development")?.name ||
      SERVICE_PILLARS[1]?.name ||
      "Website Development"
    );
  }

  return SERVICE_PILLARS[1]?.name || SERVICE_PILLARS[0]?.name || "Website Development";
}

function getInitialBudget(selectedPlan?: SelectedQuotePlan | null): string {
  if (!selectedPlan) return BUDGET_RANGES[1];
  if (selectedPlan.requiresCustomQuote) return BUDGET_RANGES[5];
  if (selectedPlan.amountInr < 25000) return BUDGET_RANGES[0];
  if (selectedPlan.amountInr <= 75000) return BUDGET_RANGES[1];
  if (selectedPlan.amountInr <= 200000) return BUDGET_RANGES[2];
  return BUDGET_RANGES[3];
}

export function QuoteForm({
  defaultService,
  selectedPlan = null,
}: {
  defaultService?: string;
  selectedPlan?: SelectedQuotePlan | null;
}) {
  const [currency] = useCurrency();
  const [activePlan, setActivePlan] = useState<SelectedQuotePlan | null>(
    selectedPlan
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "India",
    phone: "",
    required_service: getInitialService(defaultService, selectedPlan),
    description: "",
    budget_range: getInitialBudget(selectedPlan),
    expected_timeline:
      selectedPlan?.category === "subscription" ? TIMELINES[3] : TIMELINES[1],
    reference_links: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const formattedPlanPrice = activePlan
    ? activePlan.requiresCustomQuote
      ? "Custom Quotation"
      : `${formatCurrencyAmount(
          activePlan.amountInr,
          currency,
          activePlan.usdRate
        )}${
          activePlan.billingPeriod === "one-time"
            ? " (Starting / One-time)"
            : activePlan.billingPeriod === "yearly"
              ? `/year (${activePlan.discountAppliedPercent}% off)`
              : "/month"
        }`
    : null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    const finalDescription = activePlan
      ? `[Selected Plan: ${activePlan.planName} — ${formattedPlanPrice}${
          !activePlan.requiresCustomQuote && currency === "USD"
            ? ` | Base: ₹${activePlan.amountInr.toLocaleString("en-IN")}`
            : ""
        }]\n\n${form.description.trim()}`
      : form.description;

    try {
      const res = await fetch("/api/v1/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          description: finalDescription,
        }),
      });
      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "Unable to submit inquiry.");
      } else {
        setSuccess(
          json.message ||
            "Your project inquiry has been received. We will contact you shortly."
        );
        setForm({
          name: "",
          email: "",
          country: "India",
          phone: "",
          required_service: SERVICE_PILLARS[1]?.name || "Website Development",
          description: "",
          budget_range: BUDGET_RANGES[1],
          expected_timeline: TIMELINES[1],
          reference_links: "",
        });
        setActivePlan(null);
      }
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-[14px] border border-[#D9D9D9] bg-white p-6 sm:p-8"
    >
      {activePlan && (
        <div className="flex items-start justify-between gap-3 rounded-[10px] border border-[#009DFF] bg-[#009DFF]/5 p-4">
          <div className="flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#009DFF]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
                Selected Plan From Pricing
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#111111]">
                {activePlan.planName} — {formattedPlanPrice}
              </p>
              <p className="mt-1 text-xs text-[#4B5563]">
                Included automatically with your quotation request.{" "}
                <Link
                  href="/pricing"
                  className="font-semibold text-[#0C85D0] underline"
                >
                  Change plan
                </Link>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActivePlan(null)}
            aria-label="Remove selected plan"
            className="rounded p-1 text-[#4B5563] hover:bg-white hover:text-[#111111] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-3 rounded-[10px] border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p>{success}</p>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-3 rounded-[10px] border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p>{error}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="mt-2 w-full rounded-[8px] border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
            Business Email *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-[8px] border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
            Country *
          </label>
          <input
            type="text"
            required
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder="India, USA, UK, UAE..."
            className="mt-2 w-full rounded-[8px] border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
            Phone / WhatsApp (Optional)
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 ..."
            className="mt-2 w-full rounded-[8px] border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
            Required Service *
          </label>
          <select
            required
            value={form.required_service}
            onChange={(e) =>
              setForm({ ...form, required_service: e.target.value })
            }
            className="mt-2 w-full rounded-[8px] border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          >
            {SERVICE_PILLARS.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Multiple Services / Custom Solution">
              Multiple Services / Custom Solution
            </option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
            Budget Range *
          </label>
          <select
            required
            value={form.budget_range}
            onChange={(e) => setForm({ ...form, budget_range: e.target.value })}
            className="mt-2 w-full rounded-[8px] border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          >
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
            Expected Timeline *
          </label>
          <select
            required
            value={form.expected_timeline}
            onChange={(e) =>
              setForm({ ...form, expected_timeline: e.target.value })
            }
            className="mt-2 w-full rounded-[8px] border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
          >
            {TIMELINES.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
          Project Description *
        </label>
        <textarea
          required
          rows={5}
          minLength={20}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Tell us about your business goals, target users, required features, or existing system..."
          className="mt-2 w-full rounded-[8px] border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111]">
          Reference Links (Optional)
        </label>
        <input
          type="text"
          value={form.reference_links}
          onChange={(e) =>
            setForm({ ...form, reference_links: e.target.value })
          }
          placeholder="Website links, Figma, Google Doc, or example references"
          className="mt-2 w-full rounded-[8px] border border-[#D9D9D9] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#009DFF] focus:outline-none"
        />
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Inquiry...
          </>
        ) : (
          <>
            Submit Project Inquiry
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
