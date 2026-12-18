"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Trash2 } from "lucide-react";

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "replied" | "archived";
  created_at: string;
}

const STATUS_STYLES: Record<ContactMessageItem["status"], string> = {
  unread: "bg-sky-50 text-sky-700 border-sky-200",
  read: "bg-slate-100 text-slate-700 border-slate-200",
  replied: "bg-emerald-50 text-emerald-700 border-emerald-200",
  archived: "bg-amber-50 text-amber-700 border-amber-200",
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

export function AdminMessagesTable({
  initialMessages,
}: {
  initialMessages: ContactMessageItem[];
}) {
  const router = useRouter();
  const [messages, setMessages] = useState(initialMessages);
  const [filter, setFilter] = useState<string>("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const visible =
    filter === "all" ? messages : messages.filter((m) => m.status === filter);

  async function updateStatus(id: string, status: ContactMessageItem["status"]) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/v1/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Update failed");
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
      router.refresh();
    } catch {
      setError("Could not update message status. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteMessage(id: string) {
    if (!window.confirm("Delete this message permanently?")) return;
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/v1/admin/messages/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setMessages((prev) => prev.filter((m) => m.id !== id));
      router.refresh();
    } catch {
      setError("Could not delete message. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {["all", "unread", "read", "replied", "archived"].map((tab) => (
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

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
          {error}
        </div>
      )}

      {visible.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No messages found in this view.
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((msg) => (
            <div
              key={msg.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-slate-900">
                      {msg.subject}
                    </h3>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${STATUS_STYLES[msg.status]}`}
                    >
                      {msg.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    From <span className="font-medium text-slate-700">{msg.name}</span> ({msg.email}) ·{" "}
                    <span suppressHydrationWarning>{formatIST(msg.created_at)}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={msg.status}
                    disabled={busyId === msg.id}
                    onChange={(e) =>
                      updateStatus(msg.id, e.target.value as ContactMessageItem["status"])
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
                  >
                    <option value="unread">Unread</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                  <a
                    href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-sky-700"
                  >
                    <Mail className="h-3.5 w-3.5" /> Reply
                  </a>
                  <button
                    type="button"
                    disabled={busyId === msg.id}
                    onClick={() => deleteMessage(msg.id)}
                    className="inline-flex items-center justify-center rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                    title="Delete message"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
