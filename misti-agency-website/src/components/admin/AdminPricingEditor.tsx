"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, RotateCcw, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import {
  DEFAULT_PRICING_CATALOG,
  computeYearlyInr,
  type PricingCatalog,
} from "@/lib/data/pricing-catalog";

type TabId =
  | "general"
  | "projects"
  | "subscriptions"
  | "services"
  | "social-media"
  | "paid-ads"
  | "addons";

const TABS: { id: TabId; label: string }[] = [
  { id: "general", label: "Global Settings" },
  { id: "projects", label: "Project Plans" },
  { id: "subscriptions", label: "Subscriptions" },
  { id: "services", label: "Service Prices" },
  { id: "social-media", label: "Social Media" },
  { id: "paid-ads", label: "Paid Ads" },
  { id: "addons", label: "Add-Ons" },
];

export function AdminPricingEditor({
  initialCatalog,
}: {
  initialCatalog: PricingCatalog;
}) {
  const router = useRouter();
  const [catalog, setCatalog] = useState<PricingCatalog>(initialCatalog);
  const [tab, setTab] = useState<TabId>("projects");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  async function handleSave() {
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/v1/admin/pricing", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ catalog }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json.error || "Failed to save pricing");
      }
      setCatalog(json.catalog);
      setStatus({
        type: "ok",
        text: "All prices saved & published live to /pricing, /social-media-management, and /paid-advertising.",
      });
      router.refresh();
    } catch (err) {
      setStatus({
        type: "err",
        text: err instanceof Error ? err.message : "Could not save pricing.",
      });
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    if (!window.confirm("Reset all prices in the editor back to MISTI AGENCY defaults? Click Save afterward to publish.")) {
      return;
    }
    setCatalog(DEFAULT_PRICING_CATALOG);
    setStatus({
      type: "ok",
      text: "Defaults loaded in editor. Click 'Save All Pricing' to publish.",
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap gap-1.5">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === t.id
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-60 cursor-pointer"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            {saving ? "Saving..." : "Save All Pricing"}
          </button>
        </div>
      </div>

      {status && (
        <div
          className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-xs font-medium ${
            status.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {status.type === "ok" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      {/* Global Settings */}
      {tab === "general" && (
        <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Yearly Subscription Discount (%)
            </label>
            <input
              type="number"
              min={0}
              max={50}
              value={catalog.yearlyDiscountPercent}
              onChange={(e) =>
                setCatalog((prev) => ({
                  ...prev,
                  yearlyDiscountPercent: Math.max(
                    0,
                    Math.min(50, Number(e.target.value) || 0)
                  ),
                }))
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <p className="mt-1 text-xs text-slate-500">
              Applied automatically to yearly subscription billing (default: 10%).
            </p>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              USD Conversion Rate (1 USD = ₹ INR)
            </label>
            <input
              type="number"
              min={1}
              step="0.5"
              value={catalog.usdExchangeRate}
              onChange={(e) =>
                setCatalog((prev) => ({
                  ...prev,
                  usdExchangeRate: Math.max(1, Number(e.target.value) || 84),
                }))
              }
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <p className="mt-1 text-xs text-slate-500">
              Used when visitors toggle INR/USD on the Pricing page.
            </p>
          </div>
        </div>
      )}

      {/* Project Plans */}
      {tab === "projects" && (
        <div className="space-y-4">
          {catalog.projectPlans.map((plan, idx) => (
            <div
              key={plan.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
            >
              <div className="grid gap-3 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Plan Name
                  </label>
                  <input
                    value={plan.name}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        projectPlans: prev.projectPlans.map((p, i) =>
                          i === idx ? { ...p, name: e.target.value } : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Badge
                  </label>
                  <input
                    value={plan.badge}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        projectPlans: prev.projectPlans.map((p, i) =>
                          i === idx ? { ...p, badge: e.target.value } : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Starting Price (₹ INR, blank = Custom)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={plan.startingPriceInr ?? ""}
                    placeholder="Custom"
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        projectPlans: prev.projectPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                startingPriceInr:
                                  e.target.value === ""
                                    ? null
                                    : Math.max(0, Number(e.target.value) || 0),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    CTA Button Label
                  </label>
                  <input
                    value={plan.ctaLabel}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        projectPlans: prev.projectPlans.map((p, i) =>
                          i === idx ? { ...p, ctaLabel: e.target.value } : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Inclusions (one per line)
                  </label>
                  <textarea
                    rows={5}
                    value={plan.inclusions.join("\n")}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        projectPlans: prev.projectPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                inclusions: e.target.value
                                  .split("\n")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Exclusions (one per line)
                  </label>
                  <textarea
                    rows={5}
                    value={plan.exclusions.join("\n")}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        projectPlans: prev.projectPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                exclusions: e.target.value
                                  .split("\n")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Subscription Plans */}
      {tab === "subscriptions" && (
        <div className="space-y-4">
          {catalog.subscriptionPlans.map((plan, idx) => (
            <div
              key={plan.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
            >
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Plan Name
                  </label>
                  <input
                    value={plan.name}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        subscriptionPlans: prev.subscriptionPlans.map((p, i) =>
                          i === idx ? { ...p, name: e.target.value } : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Monthly Price (₹ INR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={plan.monthlyPriceInr}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        subscriptionPlans: prev.subscriptionPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                monthlyPriceInr: Math.max(
                                  0,
                                  Number(e.target.value) || 0
                                ),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex flex-col justify-end rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                  <span>
                    Auto Yearly ({catalog.yearlyDiscountPercent}% off):{" "}
                    <strong className="text-slate-900">
                      ₹
                      {computeYearlyInr(
                        plan.monthlyPriceInr,
                        catalog.yearlyDiscountPercent
                      ).toLocaleString("en-IN")}
                      /year
                    </strong>
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Inclusions (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={plan.inclusions.join("\n")}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        subscriptionPlans: prev.subscriptionPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                inclusions: e.target.value
                                  .split("\n")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Exclusions (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={plan.exclusions.join("\n")}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        subscriptionPlans: prev.subscriptionPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                exclusions: e.target.value
                                  .split("\n")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Service Prices */}
      {tab === "services" && (
        <div className="grid gap-4 md:grid-cols-2">
          {catalog.serviceCategories.map((cat, cIdx) => (
            <div
              key={cat.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
            >
              <h3 className="text-sm font-bold text-slate-900">{cat.category}</h3>
              {cat.items.map((item, iIdx) => (
                <div
                  key={item.id}
                  className="grid grid-cols-3 gap-2 items-center border-t border-slate-100 pt-2.5"
                >
                  <div className="col-span-2">
                    <p className="text-xs font-semibold text-slate-800">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-500">{item.billing}</p>
                  </div>
                  <input
                    type="number"
                    min={0}
                    value={item.startingPriceInr}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        serviceCategories: prev.serviceCategories.map((c, ci) =>
                          ci === cIdx
                            ? {
                                ...c,
                                items: c.items.map((it, ii) =>
                                  ii === iIdx
                                    ? {
                                        ...it,
                                        startingPriceInr: Math.max(
                                          0,
                                          Number(e.target.value) || 0
                                        ),
                                      }
                                    : it
                                ),
                              }
                            : c
                        ),
                      }))
                    }
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-right text-xs font-semibold"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Social Media Plans */}
      {tab === "social-media" && (
        <div className="space-y-4">
          {catalog.socialMediaPlans.map((plan, idx) => (
            <div
              key={plan.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
            >
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Plan Name
                  </label>
                  <input
                    value={plan.name}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        socialMediaPlans: prev.socialMediaPlans.map((p, i) =>
                          i === idx ? { ...p, name: e.target.value } : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Monthly Price (₹ INR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={plan.monthlyPriceInr}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        socialMediaPlans: prev.socialMediaPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                monthlyPriceInr: Math.max(
                                  0,
                                  Number(e.target.value) || 0
                                ),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Deliverable Summary
                  </label>
                  <input
                    value={plan.deliverableSummary}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        socialMediaPlans: prev.socialMediaPlans.map((p, i) =>
                          i === idx
                            ? { ...p, deliverableSummary: e.target.value }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Inclusions (one per line)
                  </label>
                  <textarea
                    rows={5}
                    value={plan.inclusions.join("\n")}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        socialMediaPlans: prev.socialMediaPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                inclusions: e.target.value
                                  .split("\n")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Exclusions (one per line)
                  </label>
                  <textarea
                    rows={5}
                    value={plan.exclusions.join("\n")}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        socialMediaPlans: prev.socialMediaPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                exclusions: e.target.value
                                  .split("\n")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Paid Ads Plans */}
      {tab === "paid-ads" && (
        <div className="space-y-4">
          {catalog.paidAdsPlans.map((plan, idx) => (
            <div
              key={plan.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
            >
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Plan Name
                  </label>
                  <input
                    value={plan.name}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        paidAdsPlans: prev.paidAdsPlans.map((p, i) =>
                          i === idx ? { ...p, name: e.target.value } : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Monthly Management Fee (₹ INR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={plan.monthlyPriceInr}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        paidAdsPlans: prev.paidAdsPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                monthlyPriceInr: Math.max(
                                  0,
                                  Number(e.target.value) || 0
                                ),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Summary
                  </label>
                  <input
                    value={plan.deliverableSummary}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        paidAdsPlans: prev.paidAdsPlans.map((p, i) =>
                          i === idx
                            ? { ...p, deliverableSummary: e.target.value }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Inclusions (one per line)
                  </label>
                  <textarea
                    rows={5}
                    value={plan.inclusions.join("\n")}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        paidAdsPlans: prev.paidAdsPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                inclusions: e.target.value
                                  .split("\n")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Exclusions (one per line)
                  </label>
                  <textarea
                    rows={5}
                    value={plan.exclusions.join("\n")}
                    onChange={(e) =>
                      setCatalog((prev) => ({
                        ...prev,
                        paidAdsPlans: prev.paidAdsPlans.map((p, i) =>
                          i === idx
                            ? {
                                ...p,
                                exclusions: e.target.value
                                  .split("\n")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : p
                        ),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add-Ons */}
      {tab === "addons" && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          {catalog.addons.map((addon, idx) => (
            <div
              key={addon.id}
              className="grid gap-3 sm:grid-cols-4 items-center border-b border-slate-100 pb-3 last:border-0"
            >
              <div className="sm:col-span-2">
                <input
                  value={addon.name}
                  onChange={(e) =>
                    setCatalog((prev) => ({
                      ...prev,
                      addons: prev.addons.map((a, i) =>
                        i === idx ? { ...a, name: e.target.value } : a
                      ),
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium"
                />
              </div>
              <input
                value={addon.unit}
                onChange={(e) =>
                  setCatalog((prev) => ({
                    ...prev,
                    addons: prev.addons.map((a, i) =>
                      i === idx ? { ...a, unit: e.target.value } : a
                    ),
                  }))
                }
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
              />
              <input
                type="number"
                min={0}
                value={addon.priceInr}
                onChange={(e) =>
                  setCatalog((prev) => ({
                    ...prev,
                    addons: prev.addons.map((a, i) =>
                      i === idx
                        ? { ...a, priceInr: Math.max(0, Number(e.target.value) || 0) }
                        : a
                    ),
                  }))
                }
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-right text-xs font-semibold"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
