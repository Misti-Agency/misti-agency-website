"use client";

import { useState } from "react";
import { CheckCircle2, ArrowRight, Tag, Layers } from "lucide-react";
import type { PricingPlan } from "@/lib/services/pricing";
import { ButtonLink } from "@/components/ui/Button";
import { cn, formatMinorCurrency } from "@/lib/utils";

const CYCLE_FILTERS = [
  { key: "all", label: "All Plans" },
  { key: "one_time", label: "One-Time" },
  { key: "monthly", label: "Monthly" },
  { key: "yearly", label: "Yearly" },
] as const;

const CYCLE_LABEL: Record<PricingPlan["billing_cycle"], string> = {
  one_time: "One-time payment",
  monthly: "per month",
  yearly: "per year",
  custom: "Custom quotation",
};

export function PricingGrid({ plans }: { plans: PricingPlan[] }) {
  const [cycle, setCycle] = useState<string>("all");

  const filtered =
    cycle === "all"
      ? plans
      : plans.filter(
          (p) => p.billing_cycle === cycle || p.billing_cycle === "custom"
        );

  return (
    <div>
      {plans.length > 0 && (
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-[10px] border border-[#D9D9D9] bg-[#F5F7FA] p-1">
            {CYCLE_FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setCycle(item.key)}
                className={cn(
                  "rounded-[8px] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  cycle === item.key
                    ? "bg-[#111111] text-white"
                    : "text-[#4B5563] hover:text-[#111111]"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="inline-flex items-center gap-1.5 text-xs text-[#4B5563]">
            <Tag className="h-3.5 w-3.5 text-[#009DFF]" />
            Coupon codes &amp; applicable taxes/gateway fees apply at checkout.
          </p>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-[14px] border border-dashed border-[#D9D9D9] bg-[#F5F7FA] p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D9] bg-white text-[#009DFF]">
            <Layers className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-[#111111]">
            Live Service Plans Managed From Our Admin Dashboard
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#4B5563]">
            MISTI AGENCY never hardcodes outdated rates on the website. Starter,
            Professional, and Enterprise plans appear here automatically once
            published in Admin Pricing Management.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/quote" variant="primary" size="md">
              Request a Custom Quotation
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/services" variant="outline" size="md">
              Explore Services
            </ButtonLink>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          {filtered.map((plan) => {
            const isCustom =
              plan.billing_cycle === "custom" || plan.price_minor === 0;
            return (
              <div
                key={plan.id}
                className={cn(
                  "flex flex-col justify-between rounded-[14px] border bg-white p-8",
                  plan.is_featured
                    ? "border-[#009DFF] ring-1 ring-[#009DFF]"
                    : "border-[#D9D9D9]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#F5F7FA] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
                      {plan.tier}
                    </span>
                    {plan.is_featured && (
                      <span className="rounded-full bg-[#009DFF] px-2.5 py-0.5 text-xs font-semibold text-white">
                        Popular
                      </span>
                    )}
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-[#111111]">
                    {plan.name}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[#4B5563]">
                    {plan.description}
                  </p>
                  <div className="mt-6 border-y border-[#D9D9D9] py-5">
                    {isCustom ? (
                      <p className="font-heading text-3xl font-bold text-[#111111]">
                        Custom Quote
                      </p>
                    ) : (
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-heading text-3xl font-bold tabular-nums text-[#111111]">
                          {formatMinorCurrency(plan.price_minor, plan.currency_code)}
                        </span>
                        <span className="text-xs font-medium text-[#4B5563]">
                          {CYCLE_LABEL[plan.billing_cycle]}
                        </span>
                      </div>
                    )}
                  </div>
                  {plan.features.length > 0 && (
                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#009DFF]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mt-8">
                  <ButtonLink
                    href={
                      isCustom
                        ? `/quote?plan=${plan.slug}`
                        : `/dashboard/orders?plan=${plan.slug}`
                    }
                    variant={plan.is_featured ? "primary" : "secondary"}
                    size="md"
                    className="w-full"
                  >
                    {isCustom ? "Request Custom Quote" : "Order Plan Securely"}
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-12 rounded-[14px] border border-[#D9D9D9] bg-[#111111] p-8 text-white sm:flex sm:items-center sm:justify-between sm:gap-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#009DFF]">
            Enterprise &amp; Custom Scope
          </p>
          <h3 className="mt-2 text-2xl font-bold">
            Need a tailored software, game, mobile app, or AI quotation?
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-gray-300">
            Share your requirements and receive an itemized milestone proposal
            with clear timelines and transparent pricing.
          </p>
        </div>
        <div className="mt-6 shrink-0 sm:mt-0">
          <ButtonLink href="/quote" variant="primary" size="lg">
            Get a Custom Quote
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
