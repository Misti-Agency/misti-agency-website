import { requireClientAuth } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { SupportTicketForm } from "./SupportTicketForm";

export default async function ClientSupportPage() {
  const { user } = await requireClientAuth();
  const supabase = await createServerSupabaseClient();

  const { data: tickets } = await supabase!
    .from("support_tickets")
    .select("id, subject, priority, status, created_at")
    .eq("client_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#111111]">Support Requests</h1>
        <p className="mt-1 text-sm text-[#4B5563]">
          Submit a ticket directly to the MISTI AGENCY team.
        </p>
      </div>

      <SupportTicketForm />

      <div className="rounded-[12px] border border-[#D9D9D9] bg-white p-6">
        <h2 className="text-base font-bold text-[#111111]">Your Tickets</h2>
        {!tickets || tickets.length === 0 ? (
          <p className="mt-4 text-sm text-[#4B5563]">No support tickets yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-[#D9D9D9]">
            {tickets.map((t) => (
              <div
                key={t.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-[#111111]">
                    {t.subject}
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    {new Date(t.created_at).toLocaleDateString("en-IN")} ·
                    Priority: {t.priority}
                  </p>
                </div>
                <span className="rounded bg-[#F5F7FA] px-2.5 py-1 text-xs font-semibold uppercase text-[#111111]">
                  {t.status.replaceAll("_", " ")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
