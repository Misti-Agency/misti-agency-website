import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | MISTI AGENCY",
  description:
    "Verified client projects and real outcomes delivered by MISTI AGENCY across websites, software, mobile apps, games, and AI.",
};

const categories = [
  "Websites",
  "Software",
  "Mobile Apps",
  "Games",
  "AI Projects",
];

export default function PortfolioPage() {
  return (
    <div className="max-w-[1120px] mx-auto px-6 py-16 text-[#111111]">
      <h1 className="font-heading font-bold text-3xl md:text-4xl">
        Portfolio &amp; Case Studies
      </h1>
      <p className="mt-3 text-[#5B6472] max-w-[620px]">
        We only publish genuine, delivered work with verified outcomes — never
        fabricated case studies or stock client logos.
      </p>

      <div className="flex flex-wrap gap-2.5 mt-8">
        {categories.map((c) => (
          <span
            key={c}
            className="border border-[#D9D9D9] bg-white px-4 py-2 rounded-full text-sm font-medium text-[#5B6472]"
          >
            {c}
          </span>
        ))}
      </div>

      <div className="border border-[#D9D9D9] bg-[#F5F7FA] rounded-lg p-10 text-center mt-10">
        <h2 className="font-heading font-bold text-xl">
          Our first case studies are in progress
        </h2>
        <p className="text-[#5B6472] mt-3 max-w-[480px] mx-auto">
          We&apos;re currently delivering our first verified projects. Each case
          study will appear here once the client approves publication — with
          real screenshots, scope, and outcomes.
        </p>
        <Link
          href="/quote"
          className="inline-block mt-6 px-6 py-3 rounded bg-[#111111] text-white font-semibold text-sm hover:bg-[#0C85D0] transition-colors"
        >
          Start the first project together
        </Link>
      </div>
    </div>
  );
}
