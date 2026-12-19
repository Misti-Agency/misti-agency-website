import { getPricingCatalog } from "@/lib/services/pricing-catalog";
import { getLiveUsdToInrRate } from "@/lib/services/exchange-rate";
import { AdminPricingEditor } from "@/components/admin/AdminPricingEditor";

export const dynamic = "force-dynamic";

export default async function AdminPricingPage() {
  const storedCatalog = await getPricingCatalog({ useLiveUsdRate: false });
  const liveFx = await getLiveUsdToInrRate(storedCatalog.usdExchangeRate);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dynamic Pricing Manager
          </h1>
          <p className="text-sm text-slate-600">
            Edit INR prices live across the website. USD prices automatically
            recalculate from the live USD/INR exchange rate.
          </p>
        </div>
        <div
          className={`rounded-lg border px-3.5 py-2 text-xs font-semibold ${
            liveFx.source === "live"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-amber-200 bg-amber-50 text-amber-800"
          }`}
        >
          {liveFx.source === "live" ? "Live Auto FX:" : "Fallback FX:"} 1 USD = ₹
          {liveFx.rate.toFixed(2)} ({liveFx.provider})
        </div>
      </div>
      <AdminPricingEditor initialCatalog={storedCatalog} />
    </div>
  );
}
