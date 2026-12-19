"use client";

import { useState } from "react";
import { useCurrency } from "@/lib/hooks/useCurrency";
import Link from "next/link";
import {
  Check,
  X,
  ArrowRight,
  ShieldAlert,
  Share2,
  Megaphone,
  FileText,
} from "lucide-react";
import {
  computeYearlyInr,
  formatCurrencyAmount,
  type PricingCatalog,
} from "@/lib/data/pricing-catalog";

const THIRD_PARTY_COSTS = [
  { item: "Domain Registration & Renewal", payer: "Client", note: "Registered in client's own account" },
  { item: "Web Hosting & Server Infrastructure", payer: "Client", note: "Client-owned or managed billing" },
  { item: "Cloud Storage & Database Usage", payer: "Client", note: "Usage-based provider billing" },
  { item: "Paid API Integrations & Usage", payer: "Client", note: "Maps, analytics, external APIs" },
  { item: "AI API Credits", payer: "Client", note: "OpenAI / Gemini / LLM usage credits" },
  { item: "Email, SMS & WhatsApp Services", payer: "Client", note: "Transactional or campaign messaging" },
  { item: "Premium Plugins, Themes & Licenses", payer: "Client", note: "Paid third-party software licenses" },
  { item: "Payment Gateway Transaction Fees", payer: "Client", note: "Charged directly by Razorpay / Stripe" },
  {
    item: "SSL Certificate",
    payer: "Client (if paid)",
    note: "No extra fee where free SSL is included with hosting",
  },
];

export function PricingContent({ catalog }: { catalog: PricingCatalog & { usdRateSource?: "live" | "fallback" } }) {
  const [yearly, setYearly] = useState(false);
  const [currency, setCurrency] = useCurrency();

  const fmt = (inr: number) =>
    formatCurrencyAmount(inr, currency, catalog.usdExchangeRate);

  return (
    <div className="max-w-[1120px] mx-auto px-6 py-16 text-[#111111]">
      {/* Header & Currency Switch */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#009DFF]">
            Transparent Pricing
          </p>
          <h1 className="mt-2 font-heading font-bold text-3xl md:text-4xl">
            Pricing &amp; Plans
          </h1>
          <p className="mt-3 text-[#5B6472] max-w-[640px]">
            Clear launch pricing for startups, growing businesses, and
            enterprises. Project prices are starting estimates based on scope —
            complex software, games, and AI systems receive an itemized custom
            quotation.
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-1.5">
        <div className="inline-flex items-center gap-1 rounded-full border border-[#D9D9D9] bg-[#F5F7FA] p-1">
          <button
            type="button"
            onClick={() => setCurrency("INR")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              currency === "INR" ? "bg-[#111111] text-white" : "text-[#5B6472]"
            }`}
          >
            INR (₹)
          </button>
          <button
            type="button"
            onClick={() => setCurrency("USD")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              currency === "USD" ? "bg-[#111111] text-white" : "text-[#5B6472]"
            }`}
          >
            USD ($)
          </button>
        </div>
        {currency === "USD" && (
          <p className="text-[11px] font-medium text-[#5B6472]">
            {catalog.usdRateSource === "live" ? "Live rate:" : "Approx. rate:"}{" "}
            1 USD = ₹{catalog.usdExchangeRate.toFixed(2)} (auto-updated)
          </p>
        )}
        </div>
      </div>

      {/* 1. One-time Project Plans */}
      <section className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h2 className="font-heading font-bold text-xl">
            Project Plans — One-Time
          </h2>
          <span className="text-xs text-[#5B6472]">
            All project prices cover development services listed below only.
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {catalog.projectPlans.map((p) => {
            const isCustom = p.startingPriceInr === null;
            return (
              <div
                key={p.id}
                className={`rounded-lg p-7 border flex flex-col justify-between transition ${
                  p.highlight
                    ? "border-[#009DFF] bg-[#009DFF]/5"
                    : "border-[#D9D9D9] bg-white"
                }`}
              >
                <div>
                  <span
                    className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3 ${
                      p.highlight
                        ? "text-[#009DFF] bg-[#009DFF]/10"
                        : "text-[#5B6472] bg-[#F5F7FA]"
                    }`}
                  >
                    {p.badge}
                  </span>
                  <h3 className="font-heading font-bold text-lg">{p.name}</h3>
                  <p className="text-sm text-[#5B6472] mt-1">{p.desc}</p>

                  <div className="mt-5">
                    {!isCustom && (
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#009DFF]">
                        {p.priceLabel || "Starting at"}
                      </p>
                    )}
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="font-heading font-bold text-3xl">
                        {isCustom ? "Custom" : `${fmt(p.startingPriceInr!)}+`}
                      </span>
                      <span className="text-xs text-[#5B6472]">
                        {isCustom ? "quotation" : "one-time"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#111111] mb-2.5">
                      What&apos;s Included
                    </p>
                    <ul className="space-y-2 text-sm">
                      {p.inclusions.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="h-4 w-4 shrink-0 text-[#009DFF] mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {p.exclusions.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-[#D9D9D9]/70">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#5B6472] mb-2">
                        What&apos;s Not Included
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#5B6472]">
                        {p.exclusions.map((ex) => (
                          <li key={ex} className="flex items-start gap-2">
                            <X className="h-3.5 w-3.5 shrink-0 text-rose-500 mt-0.5" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <Link
                  href={`/quote?plan=${encodeURIComponent(p.id)}`}
                  className={`block text-center mt-7 px-6 py-3 rounded font-semibold text-sm transition ${
                    p.highlight
                      ? "bg-[#111111] text-white hover:bg-[#222222]"
                      : "border border-[#D9D9D9] text-[#111111] hover:bg-[#F5F7FA]"
                  }`}
                >
                  {p.ctaLabel}
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Ongoing Support & Growth Subscriptions */}
      <section className="mt-20">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="font-heading font-bold text-xl">
              Ongoing Support &amp; Growth — Subscription
            </h2>
            <p className="text-xs text-[#5B6472] mt-1">
              Clear monthly deliverable caps. No unlimited work promises —
              transparent scope &amp; reliable turnaround.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-[#F5F7FA] border border-[#D9D9D9] rounded-full p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                !yearly ? "bg-[#111111] text-white" : "text-[#5B6472]"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                yearly ? "bg-[#111111] text-white" : "text-[#5B6472]"
              }`}
            >
              Yearly{" "}
              <span className="text-[#009DFF]">
                · save {catalog.yearlyDiscountPercent}%
              </span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {catalog.subscriptionPlans.map((p) => {
            const yearlyInr = computeYearlyInr(
              p.monthlyPriceInr,
              catalog.yearlyDiscountPercent
            );
            const activeInr = yearly ? yearlyInr : p.monthlyPriceInr;

            return (
              <div
                key={p.id}
                className={`rounded-lg p-7 border flex flex-col justify-between transition ${
                  p.highlight
                    ? "border-[#009DFF] bg-[#009DFF]/5"
                    : "border-[#D9D9D9] bg-white"
                }`}
              >
                <div>
                  {p.highlight && (
                    <span className="inline-block text-xs font-semibold text-[#009DFF] bg-[#009DFF]/10 px-3 py-1 rounded-full mb-3">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-heading font-bold text-lg">{p.name}</h3>
                  <p className="text-sm text-[#5B6472] mt-1">{p.desc}</p>

                  <div className="mt-5">
                    {p.isStartingAt && (
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#009DFF]">
                        Starting at
                      </p>
                    )}
                    <div className="mt-0.5 flex items-baseline gap-1">
                      <span className="font-heading font-bold text-3xl">
                        {fmt(activeInr)}
                      </span>
                      <span className="text-sm text-[#5B6472]">
                        /{yearly ? "year" : "month"}
                      </span>
                    </div>
                    {yearly && (
                      <p className="mt-1 text-xs text-emerald-700 font-medium">
                        Includes {catalog.yearlyDiscountPercent}% annual discount
                      </p>
                    )}
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#111111] mb-2.5">
                      What&apos;s Included
                    </p>
                    <ul className="space-y-2 text-sm">
                      {p.inclusions.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="h-4 w-4 shrink-0 text-[#009DFF] mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {p.exclusions.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-[#D9D9D9]/70">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#5B6472] mb-2">
                        What&apos;s Not Included
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#5B6472]">
                        {p.exclusions.map((ex) => (
                          <li key={ex} className="flex items-start gap-2">
                            <X className="h-3.5 w-3.5 shrink-0 text-rose-500 mt-0.5" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <Link
                  href={`/quote?plan=${encodeURIComponent(p.id)}&billing=${yearly ? "yearly" : "monthly"}`}
                  className={`block text-center mt-7 px-6 py-3 rounded font-semibold text-sm transition ${
                    p.highlight
                      ? "bg-[#111111] text-white hover:bg-[#222222]"
                      : "border border-[#D9D9D9] text-[#111111] hover:bg-[#F5F7FA]"
                  }`}
                >
                  Choose {p.name}
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dedicated Social Media & Paid Advertising Cross-Links */}
      <section className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] p-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#009DFF]">
              <Share2 className="h-4 w-4" />
              Dedicated Retainer System
            </div>
            <h3 className="mt-2 font-heading font-bold text-xl">
              Social Media Management Plans
            </h3>
            <p className="mt-1.5 text-sm text-[#5B6472]">
              Starter ({fmt(catalog.socialMediaPlans[0]?.monthlyPriceInr ?? 5999)}/mo),
              Growth ({fmt(catalog.socialMediaPlans[1]?.monthlyPriceInr ?? 9999)}/mo), and
              Premium ({fmt(catalog.socialMediaPlans[2]?.monthlyPriceInr ?? 16999)}/mo)
              with fixed posts, reels edits, and clear client-supplied media terms.
            </p>
          </div>
          <Link
            href="/social-media-management"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#009DFF]"
          >
            View Social Media Plans &amp; Inquiry Form
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] p-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#009DFF]">
              <Megaphone className="h-4 w-4" />
              Meta Ads Management
            </div>
            <h3 className="mt-2 font-heading font-bold text-xl">
              Paid Advertising Management Plans
            </h3>
            <p className="mt-1.5 text-sm text-[#5B6472]">
              Ads Starter ({fmt(catalog.paidAdsPlans[0]?.monthlyPriceInr ?? 2999)}/mo),
              Ads Growth ({fmt(catalog.paidAdsPlans[1]?.monthlyPriceInr ?? 4999)}/mo), and
              Ads Premium ({fmt(catalog.paidAdsPlans[2]?.monthlyPriceInr ?? 7999)}/mo).
              Ad budgets are paid directly through your own Meta Ad Account.
            </p>
          </div>
          <Link
            href="/paid-advertising"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#009DFF]"
          >
            View Paid Advertising Plans &amp; Inquiry Form
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 3. Service-Wise Detailed Pricing */}
      <section className="mt-20" id="service-pricing">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <div>
            <h2 className="font-heading font-bold text-2xl">
              Service-Wise Starting Prices
            </h2>
            <p className="mt-1 text-sm text-[#5B6472]">
              Every discipline has transparent starting benchmarks. Complex
              software, multi-platform apps, 3D/multiplayer games, and custom AI
              systems use tailored milestone quotations.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {catalog.serviceCategories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-lg border border-[#D9D9D9] bg-white p-6"
            >
              <h3 className="font-heading font-bold text-lg text-[#111111]">
                {cat.category}
              </h3>
              <p className="mt-1 text-xs text-[#5B6472]">{cat.note}</p>

              <div className="mt-4 divide-y divide-[#D9D9D9]/60">
                {cat.items.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#5B6472] mt-0.5">
                        {item.scopeNote}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-[11px] font-medium uppercase text-[#009DFF]">
                        Starting at
                      </span>
                      <span className="font-heading font-bold text-base text-[#111111]">
                        {fmt(item.startingPriceInr)}
                        {item.billing === "monthly" ? "/mo" : ""}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Additional Costs & Third-Party Services */}
      <section
        className="mt-20 rounded-lg border border-[#D9D9D9] bg-white p-7 md:p-9"
        id="third-party-costs"
      >
        <div className="flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-[#009DFF] mt-1" />
          <div>
            <h2 className="font-heading font-bold text-2xl">
              Additional Costs &amp; Third-Party Services
            </h2>
            <p className="mt-2 text-sm text-[#5B6472] max-w-[780px]">
              All project prices cover only the development services explicitly
              listed in the selected package. MISTI AGENCY does not include
              recurring third-party expenses in one-time development fees unless
              explicitly stated in the written project agreement. Every
              additional expense is communicated and approved by you before
              purchase — zero hidden charges.
            </p>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-lg border border-[#D9D9D9]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F7FA] text-xs uppercase text-[#5B6472] border-b border-[#D9D9D9]">
              <tr>
                <th className="px-4 py-3 font-semibold">Expense Category</th>
                <th className="px-4 py-3 font-semibold">Paid By</th>
                <th className="px-4 py-3 font-semibold">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D9D9]/60">
              {THIRD_PARTY_COSTS.map((row) => (
                <tr key={row.item}>
                  <td className="px-4 py-3 font-medium text-[#111111]">
                    {row.item}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-[#F5F7FA] border border-[#D9D9D9] px-2.5 py-0.5 text-xs font-semibold text-[#111111]">
                      {row.payer}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#5B6472]">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#009DFF] bg-[#009DFF]/5 p-5">
            <span className="inline-block rounded-full bg-[#009DFF]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#009DFF]">
              Recommended
            </span>
            <h3 className="mt-2 font-heading font-bold text-base">
              Option A — Client-Owned Accounts
            </h3>
            <p className="mt-1.5 text-xs text-[#5B6472] leading-relaxed">
              Domain, hosting, cloud, and API accounts are registered directly
              in your name so you maintain 100% ownership and pay providers at
              actual cost. MISTI AGENCY handles technical setup and ongoing
              management.
            </p>
          </div>
          <div className="rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] p-5">
            <span className="inline-block rounded-full bg-white border border-[#D9D9D9] px-2.5 py-0.5 text-[11px] font-semibold text-[#5B6472]">
              Optional
            </span>
            <h3 className="mt-2 font-heading font-bold text-base">
              Option B — Managed Hosting Package
            </h3>
            <p className="mt-1.5 text-xs text-[#5B6472] leading-relaxed">
              Prefer single-vendor convenience? We can provide managed hosting
              with transparent separation between actual infrastructure usage
              and our monthly management fee — always pre-approved in writing.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Clear Payment Policy */}
      <section
        className="mt-12 rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] p-7 md:p-9"
        id="payment-policy"
      >
        <div className="flex items-center gap-2.5">
          <FileText className="h-5 w-5 text-[#009DFF]" />
          <h2 className="font-heading font-bold text-2xl">
            Payment &amp; Billing Policy
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-[#D9D9D9] bg-white p-5">
            <p className="text-2xl font-heading font-bold text-[#009DFF]">50%</p>
            <p className="mt-1 text-sm font-semibold">Advance Payment</p>
            <p className="mt-1 text-xs text-[#5B6472]">
              Required to confirm scope, reserve schedule, and kick off project
              work.
            </p>
          </div>
          <div className="rounded-lg border border-[#D9D9D9] bg-white p-5">
            <p className="text-2xl font-heading font-bold text-[#009DFF]">30%</p>
            <p className="mt-1 text-sm font-semibold">Development Milestone</p>
            <p className="mt-1 text-xs text-[#5B6472]">
              Payable upon completion and staging review of core project
              milestones.
            </p>
          </div>
          <div className="rounded-lg border border-[#D9D9D9] bg-white p-5">
            <p className="text-2xl font-heading font-bold text-[#009DFF]">20%</p>
            <p className="mt-1 text-sm font-semibold">Before Final Delivery</p>
            <p className="mt-1 text-xs text-[#5B6472]">
              Payable prior to final production launch, repository transfer, or
              handover.
            </p>
          </div>
        </div>

        <ul className="mt-6 grid gap-2.5 text-sm text-[#5B6472] md:grid-cols-2">
          <li className="flex items-start gap-2">
            <Check className="h-4 w-4 shrink-0 text-[#009DFF] mt-0.5" />
            <span>
              <strong>Monthly &amp; Yearly Subscriptions:</strong> Billed 100%
              in advance before each billing cycle starts.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="h-4 w-4 shrink-0 text-[#009DFF] mt-0.5" />
            <span>
              <strong>Extra Revisions &amp; New Features:</strong> Work beyond
              agreed package limits receives a separate written quotation.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="h-4 w-4 shrink-0 text-[#009DFF] mt-0.5" />
            <span>
              <strong>Verified Online Checkout:</strong> All invoice and
              Razorpay payment amounts are verified strictly server-side.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="h-4 w-4 shrink-0 text-[#009DFF] mt-0.5" />
            <span>
              <strong>Refunds &amp; Cancellations:</strong> Governed by our
              transparent{" "}
              <Link
                href="/refund-policy"
                className="font-semibold text-[#111111] underline hover:text-[#009DFF]"
              >
                Refund Policy
              </Link>
              .
            </span>
          </li>
        </ul>
      </section>

      {/* 6. Request Custom Quote CTA */}
      <div className="mt-16 bg-[#111111] text-white rounded-lg p-10 text-center">
        <h2 className="font-heading font-bold text-2xl">
          Need a Custom Quotation?
        </h2>
        <p className="text-[#B7BDC6] mt-2 max-w-[600px] mx-auto text-sm">
          Building custom software, a multi-platform app, a 3D/multiplayer game,
          or an AI automation platform? Share your requirements for an itemized
          milestone quote.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/quote"
            className="inline-block px-6 py-3 rounded bg-[#009DFF] text-white font-semibold text-sm hover:bg-[#0086db] transition"
          >
            Request Custom Quote
          </Link>
          <Link
            href="/contact"
            className="inline-block px-6 py-3 rounded border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>
    </div>
  );
}
