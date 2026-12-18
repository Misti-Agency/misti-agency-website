import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F5F7FA]">
      <header className="border-b border-[#D9D9D9] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo showText={true} />
          <Link
            href="/"
            className="text-sm font-medium text-[#4B5563] hover:text-[#009DFF]"
          >
            Back to Website
          </Link>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-12">
        <div className="w-full rounded-[14px] border border-[#D9D9D9] bg-white p-8 shadow-xs">
          {children}
        </div>
      </main>
      <footer className="border-t border-[#D9D9D9] bg-white py-5 text-center text-xs text-[#4B5563]">
        © 2026 MISTI AGENCY — Secure Client &amp; Admin Access
      </footer>
    </div>
  );
}
