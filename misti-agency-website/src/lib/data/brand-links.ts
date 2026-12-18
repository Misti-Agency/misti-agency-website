export type SocialPlatform =
  | "instagram"
  | "youtube"
  | "linkedin"
  | "x"
  | "github"
  | "facebook";

export interface SocialAccount {
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
}

export interface PublicContactSettings {
  business_email: string;
  whatsapp_number?: string;
  whatsapp_message?: string;
  business_address?: string;
  business_hours?: string;
  live_chat_url?: string;
  socials: SocialAccount[];
}

export const DEFAULT_BRAND_SETTINGS: PublicContactSettings = {
  business_email: "agencymisti@gmail.com",
  socials: [
    {
      platform: "instagram",
      label: "Instagram",
      handle: "@misti.agency",
      url: "https://www.instagram.com/misti.agency",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      handle: "Misti Agency",
      url: "https://www.linkedin.com/in/misti-agency-a6a17b457",
    },
    {
      platform: "facebook",
      label: "Facebook",
      handle: "Misti Agency",
      url: "https://www.facebook.com/share/1DqUt6fKcv/",
    },
    {
      platform: "github",
      label: "GitHub",
      handle: "@Misti-Agency",
      url: "https://github.com/Misti-Agency",
    },
  ],
};
