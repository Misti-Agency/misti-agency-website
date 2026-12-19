"use client";

import { useState } from "react";
import Link from "next/link";

const projectPlans = [
  {
    name: "Starter",
    price: "₹14,999",
    note: "one-time",
    desc: "For simple, fast-turnaround projects.",
    features: [
      "Landing page or single-feature app",
      "Mobile-responsive build",
      "Basic SEO setup",
      "1 round of revisions",
      "7-day delivery",
    ],
  },
  {
    name: "Professional",
    price: "₹49,999",
    note: "starting at",
    desc: "For full business websites or apps.",
    features: [
      "Multi-page website / web app",
      "Admin-editable content",
      "Advanced SEO + analytics",
      "3 rounds of revisions",
      "Client Portal access",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "quotation",
    desc: "For software, games, and AI platforms.",
    features: [
      "Custom architecture & database",
      "Payment / subscription systems",
      "Dedicated project manager",
      "Priority support",
      "Scalable infrastructure",
    ],
  },
];

const subPlans = [
  {
    name: "Care",
    monthly: 2499,
    yearly: 24990,
    desc: "Hosting, updates & bug fixes",
    features: [
      "Uptime monitoring",
      "Monthly content updates",
      "Security patches",
      "Email support",
    ],
  },
  {
    name: "Growth",
    monthly: 7999,
    yearly: 79990,
    desc: "Maintenance + ongoing marketing",
    features: [
      "Everything in Care",
      "Social media management",
      "Monthly performance report",
      "Priority support",
    ],
    highlight: true,
  },
  {
    name: "Scale",
    monthly: 19999,
    yearly: 199990,
    desc: "Dedicated growth & dev retainer",
    features: [
      "Everything in Growth",
      "Feature development hours",
      "SEO & content strategy",
      "Dedicated account manager",
    ],
  },
];

export function PricingContent() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="max-w-[1120px] mx-auto px-6 py-16 text-[#111111]">
      <h1 className="font-heading font-bold text-3xl md:text-4xl">
        Pricing &amp; Plans
      </h1>
      <p className="mt-3 text-[#5B6472] max-w-[620px]">
        Clear plans for startups, growing teams, and enterprises. Need something
        custom? Request a tailored quotation instead.
      </p>

      {/* One-time project plans */}
      <section className="mt-14">
        <h2 className="font-heading font-bold text-xl mb-6">
          Project Plans — one-time
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projectPlans.map((p) => (
            <div
              key={p.name}
              className={`rounded-lg p-7 border flex flex-col justify-between transition ${
                p.highlight
                  ? "border-[#009DFF] bg-[#009DFF]/5"
                  : "border-[#D9D9D9] bg-white"
              }`}
            >
              <div>
                {p.highlight && (
                  <span className="inline-block text-xs font-semibold text-[#009DFF] bg-[#009DFF]/10 px-3 py-1 rounded-full mb-3">
                    Most popular
                  </span>
                )}
                <h3 className="font-heading font-bold text-lg">{p.name}</h3>
                <p className="text-sm text-[#5B6472] mt-1">{p.desc}</p>
                <div className="mt-5">
                  <span className="font-heading font-bold text-3xl">
                    {p.price}
                  </span>
                  <span className="text-sm text-[#5B6472] ml-1">{p.note}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-[#009DFF] font-bold">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/quote"
                className={`block text-center mt-7 px-6 py-3 rounded font-semibold text-sm transition ${
                  p.highlight
                    ? "bg-[#111111] text-white hover:bg-[#222222]"
                    : "border border-[#D9D9D9] text-[#111111] hover:bg-[#F5F7FA]"
                }`}
              >
                Get started
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Subscription plans */}
      <section className="mt-20">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h2 className="font-heading font-bold text-xl">
            Ongoing Support &amp; Growth — subscription
          </h2>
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
              Yearly <span className="text-[#009DFF]">· save ~17%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {subPlans.map((p) => (
            <div
              key={p.name}
              className={`rounded-lg p-7 border flex flex-col justify-between transition ${
                p.highlight
                  ? "border-[#009DFF] bg-[#009DFF]/5"
                  : "border-[#D9D9D9] bg-white"
              }`}
            >
              <div>
                {p.highlight && (
                  <span className="inline-block text-xs font-semibold text-[#009DFF] bg-[#009DFF]/10 px-3 py-1 rounded-full mb-3">
                    Most popular
                  </span>
                )}
                <h3 className="font-heading font-bold text-lg">{p.name}</h3>
                <p className="text-sm text-[#5B6472] mt-1">{p.desc}</p>
                <div className="mt-5">
                  <span className="font-heading font-bold text-3xl">
                    ₹{(yearly ? p.yearly : p.monthly).toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm text-[#5B6472] ml-1">
                    /{yearly ? "year" : "month"}
                  </span>
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-[#009DFF] font-bold">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/quote"
                className={`block text-center mt-7 px-6 py-3 rounded font-semibold text-sm transition ${
                  p.highlight
                    ? "bg-[#111111] text-white hover:bg-[#222222]"
                    : "border border-[#D9D9D9] text-[#111111] hover:bg-[#F5F7FA]"
                }`}
              >
                Subscribe
              </Link>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-16 bg-[#111111] text-white rounded-lg p-10 text-center">
        <h2 className="font-heading font-bold text-2xl">
          Need something custom?
        </h2>
        <p className="text-[#B7BDC6] mt-2">
          Software, games, and AI platforms get an itemized milestone quotation.
        </p>
        <Link
          href="/quote"
          className="inline-block mt-6 px-6 py-3 rounded bg-[#009DFF] text-white font-semibold text-sm hover:bg-[#0086db] transition"
        >
          Request a quotation
        </Link>
      </div>
    </div>
  );
}
