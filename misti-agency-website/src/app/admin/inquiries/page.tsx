import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import {
  AdminInquiriesTable,
  type ProjectInquiryItem,
} from "@/components/admin/AdminInquiriesTable";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const supabase = createAdminSupabaseClient();
  const { data } = await supabase
    .from("project_inquiries")
    .select(
      "id, name, email, country, phone, required_service, description, budget_range, expected_timeline, reference_links, status, internal_notes, created_at"
    )
    .order("created_at", { ascending: false });

  const inquiries: ProjectInquiryItem[] = (data ?? []).map((row) => ({
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    country: String(row.country),
    phone: row.phone ? String(row.phone) : null,
    required_service: String(row.required_service),
    description: String(row.description),
    budget_range: String(row.budget_range),
    expected_timeline: String(row.expected_timeline),
    reference_links: row.reference_links ? String(row.reference_links) : null,
    status: row.status as ProjectInquiryItem["status"],
    internal_notes: row.internal_notes ? String(row.internal_notes) : null,
    created_at: String(row.created_at),
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Project Inquiries
        </h1>
        <p className="text-sm text-slate-600">
          Quote requests submitted via the /quote form.
        </p>
      </div>
      <AdminInquiriesTable initialInquiries={inquiries} />
    </div>
  );
}
