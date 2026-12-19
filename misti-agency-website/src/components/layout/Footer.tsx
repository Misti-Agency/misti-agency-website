import Link from "next/link";
import { Mail } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { SocialPlatformIcon } from "@/components/layout/SocialIcons";
import {
  DEFAULT_BRAND_SETTINGS,
  type PublicContactSettings,
} from "@/lib/data/brand-links";

const footerGroups = [
  {
    title: "Services",
    links: [
      { label: "Game Development", href: "/services/game-development" },
      { label: "Website Development", href: "/services/website-development" },
      { label: "Software Development", href: "/services/software-development" },
      { label: "App Development", href: "/services/app-development" },
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "Design & Branding", href: "/services/design-branding" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Social Media Management", href: "/social-media-management" },
      { label: "Paid Advertising", href: "/paid-advertising" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog / Insights", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Legal & Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Request a Quote", href: "/quote" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

export function Footer({
  settings = DEFAULT_BRAND_SETTINGS,
}: {
  settings?: PublicContactSettings;
}) {
  const activeSocials = settings.socials.filter((s) => Boolean(s.url));

  return (
    <footer className="border-t border-[#D9D9D9] bg-[#F5F7FA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <BrandLogo showText={true} />
            <p className="mt-3 max-w-sm text-sm leading-6 text-[#4B5563]">
              We Build. We Innovate. We Grow. Full-service technology, software,
              game development, and digital solutions for India and worldwide.
            </p>

            <a
              href={`mailto:${settings.business_email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#111111] transition-colors hover:text-[#009DFF]"
            >
              <Mail className="h-4 w-4 text-[#009DFF]" />
              {settings.business_email}
            </a>

            {activeSocials.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {activeSocials.map((account) => (
                  <a
                    key={account.platform}
                    href={account.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={account.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#D9D9D9] bg-white text-[#4B5563] transition-colors hover:border-[#009DFF] hover:text-[#009DFF]"
                  >
                    <SocialPlatformIcon platform={account.platform} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-[#111111]">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#4B5563] transition-colors hover:text-[#009DFF]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#D9D9D9] pt-6 text-xs text-[#4B5563] sm:flex-row">
          <p>© 2026 MISTI AGENCY. All rights reserved.</p>
          <p>Serving India &amp; Global Markets</p>
        </div>
      </div>
    </footer>
  );
}
