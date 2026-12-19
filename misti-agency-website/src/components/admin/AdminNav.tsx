"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Mail,
  Briefcase,
  Users,
  FolderKanban,
  IndianRupee,
  ExternalLink,
  LogOut,
  ShieldCheck,
} from "lucide-react";

interface AdminNavProps {
  adminEmail: string;
  unreadMessages: number;
  newInquiries: number;
}

export function AdminNav({
  adminEmail,
  unreadMessages,
  newInquiries,
}: AdminNavProps) {
  const pathname = usePathname();

  const items = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard, badge: 0 },
    { href: "/admin/messages", label: "Messages", icon: Mail, badge: unreadMessages },
    { href: "/admin/inquiries", label: "Inquiries", icon: Briefcase, badge: newInquiries },
    { href: "/admin/clients", label: "Clients", icon: Users, badge: 0 },
    { href: "/admin/projects", label: "Projects", icon: FolderKanban, badge: 0 },
    { href: "/admin/pricing", label: "Pricing", icon: IndianRupee, badge: 0 },
  ];

  async function handleLogout() {
    await fetch("/api/v1/admin/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <>
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white">
        <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-slate-900">
              MISTI AGENCY
            </p>
            <p className="text-[11px] font-medium text-sky-600">Super Admin</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-sky-50 text-sky-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge > 0 && (
                  <span className="rounded-full bg-sky-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-slate-200 p-4">
          <div className="rounded-lg bg-slate-50 px-3 py-2">
            <p className="text-xs font-semibold text-slate-900">Signed in as</p>
            <p className="truncate text-xs text-slate-600">{adminEmail}</p>
          </div>
          <Link
            href="/"
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <ShieldCheck className="h-4 w-4 text-sky-600" />
            MISTI Admin
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-rose-600"
          >
            Sign Out
          </button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2.5">
          {items.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ${
                  active
                    ? "bg-sky-600 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {item.label}
                {item.badge > 0 ? ` (${item.badge})` : ""}
              </Link>
            );
          })}
        </nav>
      </header>
    </>
  );
}
