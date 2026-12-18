"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, MessageCircle, Trash2, Save } from "lucide-react";

export interface ProjectInquiryItem {
  id: string;
  name: string;
  email: string;
  country: string;
  phone: string | null;
  required_service: string;
  description: string;
  budget_range: string;
  expected_timeline: string;
  reference_links: string | null;
  status: "new" | "reviewing" | "quoted" | "converted" | "closed";
  internal_notes: string | null;
  created_at: string;
}

const STATUS_STYLES: Record<ProjectInquiryItem["status"], string> = {
  new: "bg-sky-50 text-sky-700 border-sky-200",
  reviewing: "bg-indigo-50 text-indigo-700 border-indigo-200",
  quoted: "bg-amber-50 text-amber-700 border-amber-200",
  converted: "bg-emerald-50 text-emerald-700 border-emerald-200",
  closed: "bg-slate-100 text-slate-600 border-slate-200",
};

function formatIST(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function safeExternalUrl(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.startsWith("https://") || trimmed.startsWith("http://")
    ? trimmed
    : null;
}

export function AdminInquiriesTable({
  initialInquiries,
}: {
  initialInquiries: ProjectInquiryItem[];
}) {
  const router = useRouter();
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [notesMap, setNotesMap] = useState<Record<string, string>>(() =>
    Object.fromEntries(initialInquiries.map((i) => [i.id, i.internal_notes || ""]))
  );
  const [filter, setFilter] = useState<string>("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const visible =
    filter === "all" ? inquiries : inquiries.filter((i) => i.status === filter);

  async function patchInquiry(
    id: string,
    payload: { status?: ProjectInquiryItem["status"]; internal_notes?: string }
  ) {
    setBusyId(id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/v1/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Update failed");
      setInquiries((prev) =>
        prev.map((i) => (i.id === id ? { ...i, ...payload } : i))
      );
      setFeedback("Saved changes.");
      router.refresh();
    } catch {
      setFeedback("Could not save inquiry update.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteInquiry(id: string) {
    if (!window.confirm("Delete this project inquiry permanently?")) return;
    setBusyId(id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/v1/admin/inquiries/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      router.refresh();
    } catch {
      setFeedback("Could not delete inquiry.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {["all", "new", "reviewing", "quoted", "converted", "closed"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition ${
                filter === tab
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        {feedback && (
          <span className="text-xs font-medium text-emerald-700">{feedback}</span>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No project inquiries found in this view.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((inq) => {
            const digits = inq.phone ? inq.phone.replace(/\D/g, "") : "";
            const waNumber = digits.length === 10 ? `91${digits}` : digits;
            const refHref = safeExternalUrl(inq.reference_links);

            return (
              <div
                key={inq.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-slate-900">
                        {inq.name} — {inq.required_service}
                      </h3>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${STATUS_STYLES[inq.status]}`}
                      >
                        {inq.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {inq.email} · {inq.country}
                      {inq.phone ? ` · ${inq.phone}` : ""} ·{" "}
                      <span suppressHydrationWarning>{formatIST(inq.created_at)}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={inq.status}
                      disabled={busyId === inq.id}
                      onChange={(e) =>
                        patchInquiry(inq.id, {
                          status: e.target.value as ProjectInquiryItem["status"],
                        })
                      }
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
                    >
                      <option value="new">New</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="quoted">Quoted</option>
                      <option value="converted">Converted</option>
                      <option value="closed">Closed</option>
                    </select>
                    <a
                      href={`mailto:${inq.email}?subject=${encodeURIComponent(
                        `MISTI AGENCY Quote — ${inq.required_service}`
                      )}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-sky-700"
                    >
                      <Mail className="h-3.5 w-3.5" /> Email
                    </a>
                    {digits.length >= 8 && (
                      <a
                        href={`https://wa.me/${waNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                      </a>
                    )}
                    <button
                      type="button"
                      disabled={busyId === inq.id}
                      onClick={() => deleteInquiry(inq.id)}
                      className="inline-flex items-center justify-center rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                      title="Delete inquiry"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
                  <div className="rounded-lg bg-slate-50 px-3 py-2">
                    <span className="text-slate-500">Budget:</span>{" "}
                    <span className="font-semibold text-slate-900">
                      {inq.budget_range}
                    </span>
                  </div>
                  <div className="rounded-lg bg-slate-50 px-3 py-2">
                    <span className="text-slate-500">Timeline:</span>{" "}
                    <span className="font-semibold text-slate-900">
                      {inq.expected_timeline}
                    </span>
                  </div>
                  <div className="rounded-lg bg-slate-50 px-3 py-2">
                    <span className="text-slate-500">Reference:</span>{" "}
                    {refHref ? (
                      <a
                        href={refHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-sky-600 hover:underline"
                      >
                        Open link
                      </a>
                    ) : (
                      <span className="font-medium text-slate-700">
                        {inq.reference_links || "None"}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-3 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                  {inq.description}
                </p>

                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <textarea
                    rows={2}
                    placeholder="Private internal notes (only visible to admin)..."
                    value={notesMap[inq.id] ?? ""}
                    onChange={(e) =>
                      setNotesMap((prev) => ({ ...prev, [inq.id]: e.target.value }))
                    }
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-sky-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={busyId === inq.id}
                    onClick={() =>
                      patchInquiry(inq.id, { internal_notes: notesMap[inq.id] ?? "" })
                    }
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 sm:self-end"
                  >
                    <Save className="h-3.5 w-3.5" /> Save Note
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
