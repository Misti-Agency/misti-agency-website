import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for MISTI AGENCY.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
        Legal
      </p>
      <h1 className="mt-2 text-4xl font-bold text-[#111111]">Privacy Policy</h1>
      <p className="mt-3 text-sm text-[#4B5563]">
        Effective Date: 2026 — MISTI AGENCY
      </p>

      <div className="mt-10 space-y-8 text-sm leading-7 text-[#4B5563]">
        <section>
          <h2 className="text-lg font-bold text-[#111111]">1. Information We Collect</h2>
          <p className="mt-2">
            We collect only the information you voluntarily submit through our
            contact forms, project inquiry forms, account registration, and
            billing workflows—such as your name, email address, country,
            optional phone number, and project requirements.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#111111]">2. How We Use Information</h2>
          <p className="mt-2">
            Your data is used exclusively to respond to inquiries, prepare
            project proposals, deliver contracted services, process authorized
            payments via Razorpay, issue digital invoices, and maintain account
            security. We never sell personal data to third parties.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#111111]">3. Payment Security</h2>
          <p className="mt-2">
            Payment card, UPI, and banking credentials are processed directly by
            certified payment gateway providers (such as Razorpay) and are never
            stored in raw form on MISTI AGENCY servers.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#111111]">4. Data Access &amp; Deletion</h2>
          <p className="mt-2">
            You may request access, correction, or deletion of your personal
            account information at any time by contacting us through our
            official Contact page.
          </p>
        </section>
      </div>
    </article>
  );
}
