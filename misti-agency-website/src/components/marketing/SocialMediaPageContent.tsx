"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X, ShieldAlert, FileText, ArrowRight } from "lucide-react";
import {
  formatCurrencyAmount,
  type PricingCatalog,
} from "@/lib/data/pricing-catalog";
import { useCurrency } from "@/lib/hooks/useCurrency";
import { CurrencyToggle } from "@/components/marketing/CurrencyToggle";
import { GrowthInquiryForm } from "@/components/marketing/GrowthInquiryForm";

export function SocialMediaPageContent({
  catalog,
}: {
  catalog: PricingCatalog & { usdRateSource?: "live" | "fallback" };
}) {
  const [currency, setCurrency] = useCurrency();
  const [selectedPlanId, setSelectedPlanId] = useState(
    catalog.socialMediaPlans[1]?.id ||
      catalog.socialMediaPlans[0]?.id ||
      "smm-starter"
  );

  const smmAddons = catalog.addons.filter((a) => a.category === "social-media");
  const fmt = (n: number) =>
    formatCurrencyAmount(n, currency, catalog.usdExchangeRate);

  return (
    <div className="max-w-[1120px] mx-auto px-6 py-16 text-[#111111]">
      {/* Hero */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#009DFF]">
            MISTI AGENCY Growth Services
          </p>
          <h1 className="mt-2 font-heading font-bold text-3xl md:text-4xl">
            Social Media Management
          </h1>
          <p className="mt-3 text-[#5B6472] max-w-[640px]">
            Structured monthly social media design, professional reels editing,
            captions, scheduling, and analytics — with transparent deliverable
            caps and clear business rules.
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-3">
          <CurrencyToggle
            currency={currency}
            onChange={setCurrency}
            usdExchangeRate={catalog.usdExchangeRate}
            usdRateSource={catalog.usdRateSource}
          />
          <div className="flex flex-wrap gap-2">
            <Link
              href="/paid-advertising"
              className="inline-flex items-center gap-1.5 rounded border border-[#D9D9D9] bg-white px-4 py-2 text-xs font-semibold text-[#111111] hover:bg-[#F5F7FA]"
            >
              Paid Advertising Plans <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 rounded border border-[#D9D9D9] bg-[#F5F7FA] px-4 py-2 text-xs font-semibold text-[#5B6472] hover:text-[#111111]"
            >
              All Agency Pricing
            </Link>
          </div>
        </div>
      </div>

      {/* Plans */}
      <section className="mt-12 grid md:grid-cols-3 gap-6">
        {catalog.socialMediaPlans.map((p) => (
          <div
            key={p.id}
            className={`rounded-lg p-7 border flex flex-col justify-between ${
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
              <h2 className="font-heading font-bold text-xl">{p.name}</h2>
              <p className="mt-1 text-sm text-[#5B6472]">{p.desc}</p>

              <div className="mt-5">
                <span className="font-heading font-bold text-3xl">
                  {fmt(p.monthlyPriceInr)}
                </span>
                <span className="text-sm text-[#5B6472] ml-1">/month</span>
                <p className="mt-1 text-xs font-semibold text-[#009DFF]">
                  {p.deliverableSummary}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#111111] mb-2.5">
                  Included Deliverables
                </p>
                <ul className="space-y-2 text-sm">
                  {p.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#009DFF] mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-[#D9D9D9]/70">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#5B6472] mb-2">
                  Not Included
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
            </div>

            <a
              href="#smm-inquiry"
              onClick={() => setSelectedPlanId(p.id)}
              className={`block text-center mt-7 px-6 py-3 rounded font-semibold text-sm transition ${
                p.highlight
                  ? "bg-[#111111] text-white hover:bg-[#222222]"
                  : "border border-[#D9D9D9] text-[#111111] hover:bg-[#F5F7FA]"
              }`}
            >
              Select {p.name}
            </a>
          </div>
        ))}
      </section>

      {/* Add-on Rates */}
      <section className="mt-14 rounded-lg border border-[#D9D9D9] bg-white p-7">
        <h2 className="font-heading font-bold text-xl">
          Additional Deliverables &amp; Platform Add-Ons
        </h2>
        <p className="mt-1 text-sm text-[#5B6472]">
          Need more reels, extra creatives, or additional channels? Add-ons are
          billed separately with prior approval.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {smmAddons.map((addon) => (
            <div
              key={addon.id}
              className="rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] p-4"
            >
              <p className="text-sm font-semibold text-[#111111]">
                {addon.name}
              </p>
              <p className="mt-2 font-heading font-bold text-lg text-[#009DFF]">
                {fmt(addon.priceInr)}{" "}
                <span className="text-xs font-normal text-[#5B6472]">
                  / {addon.unit}
                </span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Business Rules, Terms & Disclaimer */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-[#111111]">
            <ShieldAlert className="h-4 w-4 text-[#009DFF]" />
            Content Supply &amp; Scope Rules
          </div>
          <ul className="mt-3 space-y-2 text-xs text-[#5B6472] leading-relaxed">
            <li>• Clients must supply raw videos, photos, product details, and offers before monthly scheduling begins.</li>
            <li>• On-location video shooting, physical photography, and studio production are not included in any plan.</li>
            <li>• Paid advertising spend is strictly separate from Social Media Management fees.</li>
            <li>• Deliverable limits (posts, reels, platforms) are fixed per monthly cycle; extra requests are quoted separately.</li>
          </ul>
        </div>

        <div className="rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-[#111111]">
            <FileText className="h-4 w-4 text-[#009DFF]" />
            Monthly Payment, Cancellation &amp; Performance Policy
          </div>
          <ul className="mt-3 space-y-2 text-xs text-[#5B6472] leading-relaxed">
            <li>• <strong>Advance Billing:</strong> 100% monthly fee is payable in advance prior to content planning.</li>
            <li>• <strong>Cancellation:</strong> Cancel or pause anytime with 15 days written notice before the next billing date. Started cycles are non-refundable (<Link href="/refund-policy" className="underline text-[#111111]">Refund Policy</Link>).</li>
            <li>• <strong>No Guaranteed Metrics:</strong> MISTI AGENCY focuses on quality execution and consistency and never guarantees specific followers, viral reach, leads, or sales.</li>
          </ul>
        </div>
      </section>

      {/* Separate Social Media Management Inquiry Form */}
      <section
        id="smm-inquiry"
        className="mt-14 rounded-lg border border-[#D9D9D9] bg-white p-7 md:p-9"
      >
        <h2 className="font-heading font-bold text-2xl">
          Social Media Management Inquiry
        </h2>
        <p className="mt-1.5 text-sm text-[#5B6472] mb-6">
          Tell us about your brand and preferred package to schedule onboarding.
        </p>
        <GrowthInquiryForm
          key={selectedPlanId}
          inquiryType="social-media"
          currency={currency}
          defaultPlanId={selectedPlanId}
          plans={catalog.socialMediaPlans.map((p) => ({
            id: p.id,
            label: `${p.name} — ${fmt(p.monthlyPriceInr)}/month`,
          }))}
        />
      </section>

      {/* Custom Quote Banner */}
      <div className="mt-14 bg-[#111111] text-white rounded-lg p-9 text-center">
        <h2 className="font-heading font-bold text-2xl">
          Need a Multi-Brand or Custom Social Retainer?
        </h2>
        <p className="text-[#B7BDC6] mt-2 text-sm max-w-[560px] mx-auto">
          Combine Social Media Management, Paid Advertising, and Website Growth
          into a single tailored quotation.
        </p>
        <Link
          href="/quote"
          className="inline-block mt-6 px-6 py-3 rounded bg-[#009DFF] text-white font-semibold text-sm hover:bg-[#0086db] transition"
        >
          Request Custom Quote
        </Link>
      </div>
    </div>
  );
}
