import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import {
  AdminMessagesTable,
  type ContactMessageItem,
} from "@/components/admin/AdminMessagesTable";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const supabase = createAdminSupabaseClient();
  const { data } = await supabase
    .from("contact_messages")
    .select("id, name, email, subject, message, status, created_at")
    .order("created_at", { ascending: false });

  const messages: ContactMessageItem[] = (data ?? []).map((row) => ({
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    subject: String(row.subject),
    message: String(row.message),
    status: row.status as ContactMessageItem["status"],
    created_at: String(row.created_at),
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Contact Messages
        </h1>
        <p className="text-sm text-slate-600">
          Submissions sent through the /contact form.
        </p>
      </div>
      <AdminMessagesTable initialMessages={messages} />
    </div>
  );
}
