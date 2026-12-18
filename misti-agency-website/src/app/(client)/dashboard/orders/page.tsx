import { requireClientAuth } from "@/lib/auth/session";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { formatMinorCurrency } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";

export default async function ClientOrdersPage() {
  const { user } = await requireClientAuth();
  const supabase = await createServerSupabaseClient();

  const { data: orders } = await supabase!
    .from("orders")
    .select("id, order_number, currency_code, total_minor, status, created_at")
    .eq("client_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Orders</h1>
          <p className="mt-1 text-sm text-[#4B5563]">
            Your service orders and checkout statuses.
          </p>
        </div>
        <ButtonLink href="/pricing" variant="primary" size="sm">
          Browse Plans
        </ButtonLink>
      </div>

      {!orders || orders.length === 0 ? (
        <div className="rounded-[12px] border border-dashed border-[#D9D9D9] bg-white p-10 text-center">
          <p className="text-base font-bold text-[#111111]">No orders yet</p>
          <p className="mt-1 text-sm text-[#4B5563]">
            Orders placed from Pricing or approved custom quotes appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[12px] border border-[#D9D9D9] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D9D9D9] bg-[#F5F7FA] text-xs uppercase text-[#4B5563]">
              <tr>
                <th className="px-5 py-3">Order #</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D9D9]">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-5 py-4 font-semibold text-[#111111]">
                    {order.order_number}
                  </td>
                  <td className="px-5 py-4 text-[#4B5563]">
                    {new Date(order.created_at).toLocaleDateString("en-IN")}
                  </td>
                  <td className="px-5 py-4 font-semibold tabular-nums text-[#111111]">
                    {formatMinorCurrency(order.total_minor, order.currency_code)}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded bg-[#F5F7FA] px-2.5 py-1 text-xs font-semibold uppercase text-[#111111]">
                      {order.status}
                    </span>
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
