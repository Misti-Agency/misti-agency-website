"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  ShoppingBag,
  CreditCard,
  FileText,
  LifeBuoy,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  Shield,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { UserProfile } from "@/lib/auth/session";

const CLIENT_NAV = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Projects", href: "/dashboard/projects", icon: FolderKanban },
  { label: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
  { label: "Payments", href: "/dashboard/payments", icon: CreditCard },
  { label: "Invoices", href: "/dashboard/invoices", icon: FileText },
  { label: "Support", href: "/dashboard/support", icon: LifeBuoy },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { label: "Account Settings", href: "/dashboard/settings", icon: Settings },
];

export function ClientDashboardShell({
  profile,
  children,
}: {
  profile: UserProfile;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAdmin = ["super_admin", "admin", "project_manager", "content_editor", "finance_manager"].includes(
    profile.role_slug
  );

  async function handleLogout() {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-[#F5F7FA]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#D9D9D9] bg-white lg:flex">
        <div className="flex h-16 items-center border-b border-[#D9D9D9] px-5">
          <BrandLogo showText={true} href="/dashboard" />
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {CLIENT_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#009DFF]/10 text-[#0C85D0]"
                    : "text-[#4B5563] hover:bg-[#F5F7FA] hover:text-[#111111]"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}

          {isAdmin && (
            <Link
              href="/admin"
              className="mt-4 flex items-center gap-3 rounded-[8px] border border-[#D9D9D9] bg-[#111111] px-3 py-2.5 text-sm font-semibold text-white hover:bg-[#0C85D0]"
            >
              <Shield className="h-4 w-4" />
              Admin Console
            </Link>
          )}
        </nav>

        <div className="border-t border-[#D9D9D9] p-4">
          <p className="truncate text-sm font-semibold text-[#111111]">
            {profile.full_name || "Client Account"}
          </p>
          <p className="truncate text-xs text-[#4B5563]">{profile.email}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[8px] border border-[#D9D9D9] px-3 py-2 text-xs font-semibold text-[#111111] hover:bg-[#F5F7FA] cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[#D9D9D9] bg-white px-4 lg:hidden">
          <BrandLogo showText={true} href="/dashboard" />
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="rounded-md p-2 text-[#111111] hover:bg-[#F5F7FA]"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {sidebarOpen && (
          <div className="border-b border-[#D9D9D9] bg-white p-4 lg:hidden">
            <div className="space-y-1">
              {CLIENT_NAV.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-[#111111] hover:bg-[#F5F7FA]"
                  >
                    <Icon className="h-4 w-4 text-[#009DFF]" />
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 flex w-full items-center gap-2 rounded-md border border-[#D9D9D9] px-3 py-2 text-sm font-semibold text-red-700"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        )}

        <main className="mx-auto w-full max-w-6xl flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
