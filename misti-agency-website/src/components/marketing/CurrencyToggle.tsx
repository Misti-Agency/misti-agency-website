"use client";

import type { CurrencyCode } from "@/lib/hooks/useCurrency";

interface CurrencyToggleProps {
  currency: CurrencyCode;
  onChange: (next: CurrencyCode) => void;
  usdExchangeRate: number;
  usdRateSource?: "live" | "fallback";
}

export function CurrencyToggle({
  currency,
  onChange,
  usdExchangeRate,
  usdRateSource,
}: CurrencyToggleProps) {
  return (
    <div className="flex flex-col items-start md:items-end gap-1.5">
      <div className="inline-flex items-center gap-1 rounded-full border border-[#D9D9D9] bg-[#F5F7FA] p-1">
        <button
          type="button"
          onClick={() => onChange("INR")}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
            currency === "INR" ? "bg-[#111111] text-white" : "text-[#5B6472]"
          }`}
        >
          INR (₹)
        </button>
        <button
          type="button"
          onClick={() => onChange("USD")}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
            currency === "USD" ? "bg-[#111111] text-white" : "text-[#5B6472]"
          }`}
        >
          USD ($)
        </button>
      </div>
      {currency === "USD" && (
        <p className="text-[11px] font-medium text-[#5B6472]">
          {usdRateSource === "live" ? "Live rate:" : "Approx. rate:"} 1 USD = ₹
          {usdExchangeRate.toFixed(2)} (auto-updated)
        </p>
      )}
    </div>
  );
}
