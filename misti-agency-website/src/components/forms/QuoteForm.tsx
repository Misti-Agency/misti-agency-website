"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SERVICE_PILLARS } from "@/lib/data/services";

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

export function QuoteForm({ defaultService }: { defaultService?: string }) {
  const matchedService =
    SERVICE_PILLARS.find((s) => s.slug === defaultService)?.name || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "India",
    phone: "",
    required_service: matchedService || SERVICE_PILLARS[1].name,
    description: "",
    budget_range: BUDGET_RANGES[1],
    expected_timeline: TIMELINES[1],
    reference_links: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/v1/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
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
          required_service: SERVICE_PILLARS[1].name,
          description: "",
          budget_range: BUDGET_RANGES[1],
          expected_timeline: TIMELINES[1],
          reference_links: "",
        });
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
