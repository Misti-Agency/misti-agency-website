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

export function PaidAdsPageContent({
  catalog,
}: {
  catalog: PricingCatalog & { usdRateSource?: "live" | "fallback" };
}) {
  const [currency, setCurrency] = useCurrency();
  const [selectedPlanId, setSelectedPlanId] = useState(
    catalog.paidAdsPlans[1]?.id ||
      catalog.paidAdsPlans[0]?.id ||
      "ads-starter"
  );

  const adsAddons = catalog.addons.filter((a) => a.category === "paid-ads");
  const fmt = (n: number) =>
    formatCurrencyAmount(n, currency, catalog.usdExchangeRate);

  return (
    <div className="max-w-[1120px] mx-auto px-6 py-16 text-[#111111]">
      {/* Hero */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#009DFF]">
            MISTI AGENCY Performance Services
          </p>
          <h1 className="mt-2 font-heading font-bold text-3xl md:text-4xl">
            Paid Advertising Management
          </h1>
          <p className="mt-3 text-[#5B6472] max-w-[650px]">
            Transparent Meta Ads campaign setup, targeting, retargeting, and
            optimization. You pay your ad spend directly in your own Meta Ad
            Account while MISTI AGENCY charges a flat monthly management fee.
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
              href="/social-media-management"
              className="inline-flex items-center gap-1.5 rounded border border-[#D9D9D9] bg-white px-4 py-2 text-xs font-semibold text-[#111111] hover:bg-[#F5F7FA]"
            >
              Social Media Plans <ArrowRight className="h-3.5 w-3.5" />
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

      {/* Transparency Banner: Ad Spend vs Management Fee */}
      <div className="mt-8 rounded-lg border border-[#009DFF] bg-[#009DFF]/5 p-5 grid gap-4 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#009DFF]">
            1. Advertising Budget (Paid Directly to Meta)
          </p>
          <p className="mt-1 text-sm text-[#111111]">
            Your ad budget is always separate and billed directly through{" "}
            <strong>your own Meta Ad Account</strong>. MISTI AGENCY never treats
            your ad spend as agency revenue.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#009DFF]">
            2. Agency Management Fee (Paid to MISTI AGENCY)
          </p>
          <p className="mt-1 text-sm text-[#111111]">
            You pay MISTI AGENCY a fixed monthly management fee listed below for
            campaign strategy, setup, optimization, and reporting.
          </p>
        </div>
      </div>

      {/* Plans */}
      <section className="mt-10 grid md:grid-cols-3 gap-6">
        {catalog.paidAdsPlans.map((p) => (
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
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#5B6472]">
                  Monthly Management Fee
                </p>
                <div className="mt-0.5">
                  <span className="font-heading font-bold text-3xl">
                    {fmt(p.monthlyPriceInr)}
                  </span>
                  <span className="text-sm text-[#5B6472] ml-1">/month</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-[#009DFF]">
                  {p.deliverableSummary}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#111111] mb-2.5">
                  What&apos;s Included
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
              href="#ads-inquiry"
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

      {/* Paid Ads Add-Ons */}
      <section className="mt-14 rounded-lg border border-[#D9D9D9] bg-white p-7">
        <h2 className="font-heading font-bold text-xl">
          Optional Paid Advertising Add-Ons
        </h2>
        <p className="mt-1 text-sm text-[#5B6472]">
          Extra campaigns, creative packs, or landing pages are priced
          separately with written approval.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {adsAddons.map((addon) => (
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

      {/* Rules & Disclaimer */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-[#111111]">
            <ShieldAlert className="h-4 w-4 text-[#009DFF]" />
            Advertising Account &amp; Creative Rules
          </div>
          <ul className="mt-3 space-y-2 text-xs text-[#5B6472] leading-relaxed">
            <li>• Clients own their Meta Business Manager &amp; Ad Account and attach their own payment method directly to Meta.</li>
            <li>• Client supplies raw product photos, videos, pricing, and offers; on-location shooting is not included.</li>
            <li>• All ad creatives and audiences must comply with Meta Advertising Policies.</li>
            <li>• Additional channels (Google Ads, YouTube Ads) are quoted separately.</li>
          </ul>
        </div>

        <div className="rounded-lg border border-[#D9D9D9] bg-[#F5F7FA] p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-[#111111]">
            <FileText className="h-4 w-4 text-[#009DFF]" />
            Payment Terms, Cancellation &amp; Performance Disclaimer
          </div>
          <ul className="mt-3 space-y-2 text-xs text-[#5B6472] leading-relaxed">
            <li>• <strong>Monthly Advance:</strong> Agency management fees are billed 100% in advance every month.</li>
            <li>• <strong>Cancellation:</strong> Provide 15 days written notice prior to renewal to cancel or pause (<Link href="/refund-policy" className="underline text-[#111111]">Refund Policy</Link>).</li>
            <li>• <strong>No Guaranteed Results:</strong> Advertising performance depends on market demand, offer strength, landing page quality, ad budget, and Meta algorithms. MISTI AGENCY never guarantees leads, sales, followers, or ROAS.</li>
          </ul>
        </div>
      </section>

      {/* Separate Paid Advertising Inquiry Form */}
      <section
        id="ads-inquiry"
        className="mt-14 rounded-lg border border-[#D9D9D9] bg-white p-7 md:p-9"
      >
        <h2 className="font-heading font-bold text-2xl">
          Paid Advertising Management Inquiry
        </h2>
        <p className="mt-1.5 text-sm text-[#5B6472] mb-6">
          Share your business goals and estimated Meta ad budget to launch
          structured campaigns.
        </p>
        <GrowthInquiryForm
          key={selectedPlanId}
          inquiryType="paid-ads"
          currency={currency}
          defaultPlanId={selectedPlanId}
          plans={catalog.paidAdsPlans.map((p) => ({
            id: p.id,
            label: `${p.name} — ${fmt(p.monthlyPriceInr)}/month (Mgmt Fee)`,
          }))}
        />
      </section>

      {/* Custom Quote Banner */}
      <div className="mt-14 bg-[#111111] text-white rounded-lg p-9 text-center">
        <h2 className="font-heading font-bold text-2xl">
          High-Spend or Multi-Channel Ad Account?
        </h2>
        <p className="text-[#B7BDC6] mt-2 text-sm max-w-[560px] mx-auto">
          Request a custom performance marketing proposal combining landing
          pages, conversion tracking, and Meta Ads management.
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
