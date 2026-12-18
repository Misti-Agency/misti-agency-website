"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function SupportTicketForm() {
  const router = useRouter();
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("normal");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const res = await fetch("/api/v1/client/support", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, priority, message }),
    });
    const json = await res.json();

    if (!res.ok) {
      setError(json.error || "Unable to submit ticket.");
    } else {
      setSuccess(json.message);
      setSubject("");
      setMessage("");
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[12px] border border-[#D9D9D9] bg-white p-6"
    >
      <h2 className="text-base font-bold text-[#111111]">Open Support Ticket</h2>
      {success && (
        <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {success}
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-900">
          <AlertCircle className="h-4 w-4 text-red-600" />
          {error}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase text-[#111111]">
            Subject
          </label>
          <input
            type="text"
            required
            minLength={4}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Brief summary of your request"
            className="mt-1.5 w-full rounded-[8px] border border-[#D9D9D9] px-3 py-2 text-sm focus:border-[#009DFF] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#111111]">
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="mt-1.5 w-full rounded-[8px] border border-[#D9D9D9] px-3 py-2 text-sm focus:border-[#009DFF] focus:outline-none"
          >
            <option value="low">Low</option>
            <option value="normal">Normal</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase text-[#111111]">
          Details
        </label>
        <textarea
          required
          minLength={10}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your question or issue clearly..."
          className="mt-1.5 w-full rounded-[8px] border border-[#D9D9D9] px-3 py-2 text-sm focus:border-[#009DFF] focus:outline-none"
        />
      </div>
      <Button type="submit" variant="primary" size="sm" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Ticket"
        )}
      </Button>
    </form>
  );
}
