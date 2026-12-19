"use client";

import { useSyncExternalStore } from "react";

export type CurrencyCode = "INR" | "USD";

const STORAGE_KEY = "misti_currency";
const EVENT_NAME = "misti-currency-change";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(EVENT_NAME, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(EVENT_NAME, handler);
  };
}

function getSnapshot(): CurrencyCode {
  if (typeof window === "undefined") return "INR";
  return window.localStorage.getItem(STORAGE_KEY) === "USD" ? "USD" : "INR";
}

function getServerSnapshot(): CurrencyCode {
  return "INR";
}

export function useCurrency(): [CurrencyCode, (next: CurrencyCode) => void] {
  const currency = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setCurrency = (next: CurrencyCode) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(EVENT_NAME));
    }
  };

  return [currency, setCurrency];
}
