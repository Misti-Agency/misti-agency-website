import { requireClientAuth } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function ClientInvoicesPage() {
  const { user } = await requireClientAuth();
  const supabase = await createServerSupabaseClient();

  const { data: invoices } = await supabase!
    .from("invoices")
    .select("id, invoice_number, issued_at, status")
    .eq("client_id", user.id)
    .order("issued_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#111111]">Digital Invoices</h1>
        <p className="mt-1 text-sm text-[#4B5563]">
          Download official billing invoices for your verified payments.
        </p>
      </div>

      {!invoices || invoices.length === 0 ? (
        <div className="rounded-[12px] border border-dashed border-[#D9D9D9] bg-white p-10 text-center">
          <p className="text-base font-bold text-[#111111]">No invoices yet</p>
          <p className="mt-1 text-sm text-[#4B5563]">
            Digital invoices are generated automatically after verified
            payments.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[12px] border border-[#D9D9D9] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D9D9D9] bg-[#F5F7FA] text-xs uppercase text-[#4B5563]">
              <tr>
                <th className="px-5 py-3">Invoice #</th>
                <th className="px-5 py-3">Issued</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D9D9]">
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="px-5 py-4 font-semibold text-[#111111]">
                    {inv.invoice_number}
                  </td>
                  <td className="px-5 py-4 text-[#4B5563]">
                    {new Date(inv.issued_at).toLocaleDateString("en-IN")}
                  </td>
                  <td className="px-5 py-4 uppercase text-xs font-semibold">
                    {inv.status}
                  </td>
                  <td className="px-5 py-4">
                    <a
                      href={`/api/v1/invoices/${inv.id}/pdf`}
                      className="text-xs font-semibold text-[#0C85D0] hover:underline"
                    >
                      View / Print Invoice
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
