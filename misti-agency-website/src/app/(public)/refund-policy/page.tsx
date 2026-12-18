import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund and Cancellation Policy for MISTI AGENCY.",
};

export default function RefundPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
        Legal
      </p>
      <h1 className="mt-2 text-4xl font-bold text-[#111111]">Refund Policy</h1>
      <p className="mt-3 text-sm text-[#4B5563]">
        Effective Date: 2026 — MISTI AGENCY
      </p>

      <div className="mt-10 space-y-8 text-sm leading-7 text-[#4B5563]">
        <section>
          <h2 className="text-lg font-bold text-[#111111]">1. Service &amp; Milestone Refunds</h2>
          <p className="mt-2">
            Because custom engineering, design, and consulting involve dedicated
            team time, completed and approved milestones are non-refundable. If
            a project is cancelled prior to work commencing on a paid phase,
            eligible refunds are evaluated transparently against work already
            delivered.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#111111]">2. Duplicate or Failed Transactions</h2>
          <p className="mt-2">
            Any verified duplicate charge or debited failed transaction is
            refunded in full to the original payment method via our payment
            gateway once reconciled.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#111111]">3. Processing Timelines</h2>
          <p className="mt-2">
            Approved refunds are initiated through Razorpay and typically reflect
            in the customer&apos;s bank or UPI account within 5–7 business days,
            subject to banking partner timelines. Non-refundable third-party
            gateway fees may apply where permitted by law.
          </p>
        </section>
      </div>
    </article>
  );
}
