import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for MISTI AGENCY services and website.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
        Legal
      </p>
      <h1 className="mt-2 text-4xl font-bold text-[#111111]">
        Terms &amp; Conditions
      </h1>
      <p className="mt-3 text-sm text-[#4B5563]">
        Effective Date: 2026 — MISTI AGENCY
      </p>

      <div className="mt-10 space-y-8 text-sm leading-7 text-[#4B5563]">
        <section>
          <h2 className="text-lg font-bold text-[#111111]">1. Scope of Services</h2>
          <p className="mt-2">
            All software, website, mobile app, game, AI automation, design, and
            digital marketing engagements are governed by the agreed project
            proposal, pricing plan, and milestone schedule documented prior to
            kickoff.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#111111]">2. Payments &amp; Invoicing</h2>
          <p className="mt-2">
            Orders and milestones are verified server-side upon payment
            confirmation. Applicable taxes and third-party payment gateway
            transaction fees apply as disclosed at checkout or in your formal
            quotation.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#111111]">3. Intellectual Property</h2>
          <p className="mt-2">
            Upon full and final payment, custom project deliverables transfer to
            the client as defined in the project agreement, excluding pre-owned
            open-source libraries or third-party licensed components.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#111111]">4. Acceptable Use</h2>
          <p className="mt-2">
            Users must not attempt unauthorized access to client portals, admin
            dashboards, APIs, or payment endpoints. All administrative and
            security events are logged.
          </p>
        </section>
      </div>
    </article>
  );
}
