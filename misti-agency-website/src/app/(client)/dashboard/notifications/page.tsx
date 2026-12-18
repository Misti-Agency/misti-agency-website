import { requireClientAuth } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { MarkReadButton } from "./MarkReadButton";

export default async function ClientNotificationsPage() {
  const { user } = await requireClientAuth();
  const supabase = await createServerSupabaseClient();

  const { data: items } = await supabase!
    .from("notifications")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Notifications</h1>
          <p className="mt-1 text-sm text-[#4B5563]">
            Project updates, payment confirmations, and billing alerts.
          </p>
        </div>
        {items && items.some((n) => !n.is_read) && <MarkReadButton />}
      </div>

      {!items || items.length === 0 ? (
        <div className="rounded-[12px] border border-dashed border-[#D9D9D9] bg-white p-10 text-center">
          <p className="text-sm font-semibold text-[#111111]">
            You&apos;re all caught up
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <div
              key={n.id}
              className={`rounded-[10px] border p-4 ${
                n.is_read
                  ? "border-[#D9D9D9] bg-white"
                  : "border-[#009DFF] bg-[#009DFF]/5"
              }`}
            >
              <p className="text-sm font-bold text-[#111111]">{n.title}</p>
              <p className="mt-1 text-xs leading-5 text-[#4B5563]">{n.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
