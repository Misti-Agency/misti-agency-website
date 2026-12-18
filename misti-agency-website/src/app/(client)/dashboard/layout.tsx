import { requireClientAuth } from "@/lib/auth/session";
import { ClientDashboardShell } from "@/components/layout/ClientDashboardShell";

export default async function ClientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await requireClientAuth();
  return <ClientDashboardShell profile={profile}>{children}</ClientDashboardShell>;
}
