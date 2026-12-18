import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career opportunities and collaborations with MISTI AGENCY.",
};

export default function CareersPage() {
  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
            Careers at MISTI AGENCY
          </p>
          <h1 className="mt-3 text-4xl font-bold text-[#111111]">
            Build meaningful technology with high engineering standards.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#4B5563]">
            We value ownership, clean architecture, curiosity, and respect for
            craft across engineering, game development, AI, and design.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-[12px] border border-[#D9D9D9] bg-[#F5F7FA] p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D9D9D9] bg-white text-[#009DFF]">
              <Briefcase className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#111111]">
              Open Positions Managed Live
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#4B5563]">
              Active openings are published here from our Admin Dashboard. If
              you are a strong engineer, game developer, or designer interested
              in collaborating with MISTI AGENCY, feel free to introduce
              yourself via our contact page.
            </p>
            <div className="mt-6">
              <ButtonLink href="/contact" variant="secondary" size="sm">
                Send General Application
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
