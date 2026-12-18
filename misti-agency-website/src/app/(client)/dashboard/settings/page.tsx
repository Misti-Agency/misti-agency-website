import { requireClientAuth } from "@/lib/auth/session";
import { ProfileSettingsForm } from "./ProfileSettingsForm";

export default async function ClientSettingsPage() {
  const { profile } = await requireClientAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#111111]">Account Settings</h1>
        <p className="mt-1 text-sm text-[#4B5563]">
          Manage your personal and billing profile details.
        </p>
      </div>
      <ProfileSettingsForm profile={profile} />
    </div>
  );
}
