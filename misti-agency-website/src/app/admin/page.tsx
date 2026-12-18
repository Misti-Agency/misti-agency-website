import Link from "next/link";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { Mail, Briefcase, Users, FolderKanban, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

function formatIST(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function AdminOverviewPage() {
  const supabase = createAdminSupabaseClient();

  const [
    unreadMsgRes,
    newInqRes,
    clientsRes,
    projectsRes,
    ordersRes,
    recentMsgsRes,
    recentInqsRes,
  ] = await Promise.all([
    supabase
      .from("contact_messages")
      .select("id", { count: "exact", head: true })
      .eq("status", "unread"),
    supabase
      .from("project_inquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .in("status", ["onboarding", "in_progress", "review"]),
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase
      .from("contact_messages")
      .select("id, name, email, subject, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("project_inquiries")
      .select("id, name, required_service, budget_range, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const emailStatus =
    process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD
      ? { label: "Gmail Alerts Active", tone: "bg-emerald-50 text-emerald-700 border-emerald-200" }
      : process.env.RESEND_API_KEY && process.env.EMAIL_FROM_ADDRESS
        ? { label: "Resend Alerts Active", tone: "bg-emerald-50 text-emerald-700 border-emerald-200" }
        : { label: "Email Alerts Pending Setup", tone: "bg-amber-50 text-amber-700 border-amber-200" };

  const cards = [
    {
      label: "Unread Messages",
      value: unreadMsgRes.count ?? 0,
      href: "/admin/messages",
      icon: Mail,
    },
    {
      label: "New Inquiries",
      value: newInqRes.count ?? 0,
      href: "/admin/inquiries",
      icon: Briefcase,
    },
    {
      label: "Total Accounts",
      value: clientsRes.count ?? 0,
      href: "/admin/clients",
      icon: Users,
    },
    {
      label: "Active Projects",
      value: projectsRes.count ?? 0,
      href: "/admin/projects",
      icon: FolderKanban,
    },
  ];

  const recentMessages = recentMsgsRes.data ?? [];
  const recentInquiries = recentInqsRes.data ?? [];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Admin Overview
          </h1>
          <p className="text-sm text-slate-600">
            Manage MISTI AGENCY inquiries, messages, clients, and projects.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
            Total Orders: {ordersRes.count ?? 0}
          </span>
          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${emailStatus.tone}`}>
            {emailStatus.label}
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-300 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {card.label}
                </p>
                <Icon className="h-4 w-4 text-sky-600" />
              </div>
              <p className="mt-2 text-3xl font-bold text-slate-900">{card.value}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Recent Contact Messages
            </h2>
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-1 text-xs font-medium text-sky-600 hover:underline"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-slate-500">
              No contact messages yet.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentMessages.map((m) => (
                <li key={m.id} className="px-5 py-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {m.subject}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {m.name} · {m.email}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium capitalize text-slate-700">
                        {m.status}
                      </span>
                      <p className="mt-1 text-[11px] text-slate-400" suppressHydrationWarning>
                        {formatIST(m.created_at)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Recent Project Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="inline-flex items-center gap-1 text-xs font-medium text-sky-600 hover:underline"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {recentInquiries.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-slate-500">
              No project inquiries yet.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentInquiries.map((inq) => (
                <li key={inq.id} className="px-5 py-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {inq.name} — {inq.required_service}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        Budget: {inq.budget_range}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-medium capitalize text-sky-700">
                        {inq.status}
                      </span>
                      <p className="mt-1 text-[11px] text-slate-400" suppressHydrationWarning>
                        {formatIST(inq.created_at)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
