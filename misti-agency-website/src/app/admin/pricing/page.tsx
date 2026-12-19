import { getPricingCatalog } from "@/lib/services/pricing-catalog";
import { AdminPricingEditor } from "@/components/admin/AdminPricingEditor";

export const dynamic = "force-dynamic";

export default async function AdminPricingPage() {
  const catalog = await getPricingCatalog();

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Dynamic Pricing Manager
        </h1>
        <p className="text-sm text-slate-600">
          Edit project plans, subscriptions, service starting rates, Social
          Media packages, Paid Ads fees, and add-ons live across the website and
          server-side price verification API.
        </p>
      </div>
      <AdminPricingEditor initialCatalog={catalog} />
    </div>
  );
}
