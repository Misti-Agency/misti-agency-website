import { createPublicSupabaseClient } from "@/lib/supabase/public";
import {
  DEFAULT_BRAND_SETTINGS,
  type PublicContactSettings,
} from "@/lib/data/brand-links";

export type { PublicContactSettings, SocialAccount, SocialPlatform } from "@/lib/data/brand-links";

export async function getPublicContactSettings(): Promise<PublicContactSettings> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return DEFAULT_BRAND_SETTINGS;

  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "contact_info")
    .eq("is_public", true)
    .maybeSingle();

  if (error || !data || !data.value) return DEFAULT_BRAND_SETTINGS;

  const dbValue = data.value as Partial<PublicContactSettings>;
  return {
    ...DEFAULT_BRAND_SETTINGS,
    ...dbValue,
    business_email:
      dbValue.business_email || DEFAULT_BRAND_SETTINGS.business_email,
    socials:
      Array.isArray(dbValue.socials) && dbValue.socials.length > 0
        ? dbValue.socials
        : DEFAULT_BRAND_SETTINGS.socials,
  };
}
