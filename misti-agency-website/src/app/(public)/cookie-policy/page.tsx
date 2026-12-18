import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy for MISTI AGENCY.",
};

export default function CookiePolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
        Legal
      </p>
      <h1 className="mt-2 text-4xl font-bold text-[#111111]">Cookie Policy</h1>
      <p className="mt-3 text-sm text-[#4B5563]">
        Effective Date: 2026 — MISTI AGENCY
      </p>

      <div className="mt-10 space-y-8 text-sm leading-7 text-[#4B5563]">
        <section>
          <h2 className="text-lg font-bold text-[#111111]">1. Essential Cookies</h2>
          <p className="mt-2">
            We use strictly necessary HTTP-only session cookies for secure
            authentication, Client Portal and Admin Dashboard access, and CSRF
            protection.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#111111]">2. Performance &amp; Preferences</h2>
          <p className="mt-2">
            Optional analytics cookies may be used to understand page
            performance and improve usability without identifying individual
            visitors personally.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#111111]">3. Managing Cookies</h2>
          <p className="mt-2">
            You can clear or restrict cookies in your browser settings at any
            time. Disabling essential cookies may prevent login access to the
            Client Portal.
          </p>
        </section>
      </div>
    </article>
  );
}
