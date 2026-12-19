export interface LiveExchangeRate {
  rate: number;
  source: "live" | "fallback";
  provider: string;
  updatedAt: string | null;
}

const VALID_MIN_RATE = 40;
const VALID_MAX_RATE = 500;

async function fetchJsonWithTimeout(url: string, timeoutMs = 3500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getLiveUsdToInrRate(
  fallbackRate = 84
): Promise<LiveExchangeRate> {
  const safeFallback =
    typeof fallbackRate === "number" &&
    Number.isFinite(fallbackRate) &&
    fallbackRate > 0
      ? fallbackRate
      : 84;

  // 1. Primary free live FX API (no API key required)
  const primary = (await fetchJsonWithTimeout(
    "https://open.er-api.com/v6/latest/USD"
  )) as {
    rates?: { INR?: number };
    time_last_update_utc?: string;
  } | null;

  const primaryInr = primary?.rates?.INR;
  if (
    typeof primaryInr === "number" &&
    Number.isFinite(primaryInr) &&
    primaryInr >= VALID_MIN_RATE &&
    primaryInr <= VALID_MAX_RATE
  ) {
    return {
      rate: Number(primaryInr.toFixed(2)),
      source: "live",
      provider: "ExchangeRate-API",
      updatedAt: primary?.time_last_update_utc || new Date().toISOString(),
    };
  }

  // 2. Backup free FX API (ECB rates via Frankfurter, no API key required)
  const backup = (await fetchJsonWithTimeout(
    "https://api.frankfurter.dev/v1/latest?from=USD&to=INR"
  )) as {
    rates?: { INR?: number };
    date?: string;
  } | null;

  const backupInr = backup?.rates?.INR;
  if (
    typeof backupInr === "number" &&
    Number.isFinite(backupInr) &&
    backupInr >= VALID_MIN_RATE &&
    backupInr <= VALID_MAX_RATE
  ) {
    return {
      rate: Number(backupInr.toFixed(2)),
      source: "live",
      provider: "Frankfurter ECB",
      updatedAt: backup?.date || new Date().toISOString(),
    };
  }

  // 3. Safe fallback to Admin-configured rate if both APIs are unreachable
  return {
    rate: safeFallback,
    source: "fallback",
    provider: "Admin Fallback",
    updatedAt: null,
  };
}
