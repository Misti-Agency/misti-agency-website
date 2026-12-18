"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ExternalLink, Mail, Menu, Share2, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { SocialPlatformIcon } from "@/components/layout/SocialIcons";
import {
  DEFAULT_BRAND_SETTINGS,
  type PublicContactSettings,
} from "@/lib/data/brand-links";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({
  settings = DEFAULT_BRAND_SETTINGS,
}: {
  settings?: PublicContactSettings;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setSocialOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSocialOpen(false);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#D9D9D9] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo showText={true} />

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#009DFF]"
            >
              {item.label}
            </Link>
          ))}

          {/* Official Social Accounts Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setSocialOpen((v) => !v)}
              aria-expanded={socialOpen}
              className="inline-flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-sm font-medium text-[#4B5563] transition-colors hover:bg-[#F5F7FA] hover:text-[#009DFF] cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" />
              Socials
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  socialOpen ? "rotate-180 text-[#009DFF]" : ""
                }`}
              />
            </button>

            {socialOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-[12px] border border-[#D9D9D9] bg-white p-2 shadow-lg">
                <div className="border-b border-[#D9D9D9] px-3 py-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0C85D0]">
                    Official MISTI AGENCY Accounts
                  </p>
                </div>

                <div className="mt-1 space-y-0.5">
                  {settings.socials.map((account) =>
                    account.url ? (
                      <a
                        key={account.platform}
                        href={account.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setSocialOpen(false)}
                        className="flex items-center justify-between rounded-[8px] px-3 py-2 text-sm text-[#111111] transition-colors hover:bg-[#F5F7FA] hover:text-[#009DFF]"
                      >
                        <span className="flex items-center gap-2.5">
                          <SocialPlatformIcon
                            platform={account.platform}
                            className="h-4 w-4 text-[#009DFF]"
                          />
                          <span className="font-medium">{account.label}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#4B5563]">
                          {account.handle && <span>{account.handle}</span>}
                          <ExternalLink className="h-3 w-3" />
                        </span>
                      </a>
                    ) : (
                      <div
                        key={account.platform}
                        className="flex items-center justify-between rounded-[8px] px-3 py-2 text-sm text-[#4B5563]"
                      >
                        <span className="flex items-center gap-2.5">
                          <SocialPlatformIcon
                            platform={account.platform}
                            className="h-4 w-4 text-[#9CA3AF]"
                          />
                          <span>{account.label}</span>
                        </span>
                        <span className="rounded bg-[#F5F7FA] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#6B7280]">
                          Soon
                        </span>
                      </div>
                    )
                  )}
                </div>

                <div className="mt-2 border-t border-[#D9D9D9] pt-2">
                  <a
                    href={`mailto:${settings.business_email}`}
                    onClick={() => setSocialOpen(false)}
                    className="flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F5F7FA] hover:text-[#009DFF]"
                  >
                    <Mail className="h-4 w-4 text-[#009DFF]" />
                    <span className="truncate">{settings.business_email}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href="/login" variant="ghost" size="sm">
            Client Portal
          </ButtonLink>
          <ButtonLink href="/quote" variant="secondary" size="sm">
            Start a Project
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="rounded-md p-2 text-[#111111] hover:bg-[#F5F7FA] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#D9D9D9] bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-[#111111] hover:bg-[#F5F7FA]"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-2 border-t border-[#D9D9D9] pt-3">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#0C85D0]">
                Social Accounts
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 px-1">
                {settings.socials.map((account) =>
                  account.url ? (
                    <a
                      key={account.platform}
                      href={account.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-md border border-[#D9D9D9] bg-[#F5F7FA] px-3 py-2 text-xs font-medium text-[#111111]"
                    >
                      <SocialPlatformIcon
                        platform={account.platform}
                        className="h-3.5 w-3.5 text-[#009DFF]"
                      />
                      {account.label}
                    </a>
                  ) : (
                    <div
                      key={account.platform}
                      className="flex items-center justify-between rounded-md border border-[#D9D9D9] px-3 py-2 text-xs text-[#6B7280]"
                    >
                      <span className="flex items-center gap-2">
                        <SocialPlatformIcon
                          platform={account.platform}
                          className="h-3.5 w-3.5"
                        />
                        {account.label}
                      </span>
                    </div>
                  )
                )}
              </div>
              <a
                href={`mailto:${settings.business_email}`}
                className="mt-2 flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#4B5563]"
              >
                <Mail className="h-3.5 w-3.5 text-[#009DFF]" />
                {settings.business_email}
              </a>
            </div>

            <div className="mt-2 flex flex-col gap-2 border-t border-[#D9D9D9] pt-3">
              <ButtonLink href="/login" variant="outline" size="sm">
                Client Portal
              </ButtonLink>
              <ButtonLink href="/quote" variant="primary" size="sm">
                Start a Project
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
