import { requireClientAuth } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { formatMinorCurrency } from "@/lib/utils";

export default async function ClientPaymentsPage() {
  const { user } = await requireClientAuth();
  const supabase = await createServerSupabaseClient();

  const { data: payments } = await supabase!
    .from("payments")
    .select(
      "id, provider, provider_payment_id, method, currency_code, amount_minor, status, created_at"
    )
    .eq("client_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#111111]">Payment History</h1>
        <p className="mt-1 text-sm text-[#4B5563]">
          Server-verified payment transactions processed via Razorpay.
        </p>
      </div>

      {!payments || payments.length === 0 ? (
        <div className="rounded-[12px] border border-dashed border-[#D9D9D9] bg-white p-10 text-center">
          <p className="text-base font-bold text-[#111111]">
            No payment transactions yet
          </p>
          <p className="mt-1 text-sm text-[#4B5563]">
            Verified UPI, Card, Net Banking, and Wallet payments appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[12px] border border-[#D9D9D9] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D9D9D9] bg-[#F5F7FA] text-xs uppercase text-[#4B5563]">
              <tr>
                <th className="px-5 py-3">Payment ID</th>
                <th className="px-5 py-3">Method</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D9D9]">
              {payments.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-4 font-mono text-xs text-[#111111]">
                    {p.provider_payment_id || "Pending"}
                  </td>
                  <td className="px-5 py-4 uppercase text-xs text-[#4B5563]">
                    {p.method || p.provider}
                  </td>
                  <td className="px-5 py-4 font-semibold tabular-nums text-[#111111]">
                    {formatMinorCurrency(p.amount_minor, p.currency_code)}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded bg-[#F5F7FA] px-2.5 py-1 text-xs font-semibold uppercase">
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[#4B5563]">
                    {new Date(p.created_at).toLocaleDateString("en-IN")}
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
