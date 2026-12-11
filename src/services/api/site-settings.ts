import { SiteSettings } from "@/types/siteSettings";
import { DEFAULT_SITE_SETTINGS } from "@/services/mock/seedData";
import { strapiFetch } from "./client";

interface StrapiContactField {
  phone?: string;
  phoneDisplay?: string;
  whatsappNumber?: string;
  whatsappDisplay?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  workingHours?: string;
}

interface StrapiSiteSettingsRecord {
  companyName?: string;
  tagline?: string;
  category?: string;
  companyDescription?: string;
  description?: string;
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  contact?: StrapiContactField;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
  instagramUrl?: string;
  facebookUrl?: string;
  youtubeUrl?: string;
  attributes?: StrapiSiteSettingsRecord;
}

/**
 * Fetch global site settings (branding, contact details, WhatsApp number)
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  const { data, error } = await strapiFetch<StrapiSiteSettingsRecord>(
    "site-setting",
    {
      params: {
        populate: "*",
      },
    }
  );

  const envWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  if (error || !data) {
    if (envWhatsApp) {
      return {
        ...DEFAULT_SITE_SETTINGS,
        contact: {
          ...DEFAULT_SITE_SETTINGS.contact,
          whatsappNumber: envWhatsApp.replace(/\D/g, ""),
          whatsappDisplay: envWhatsApp,
        },
      };
    }
    return DEFAULT_SITE_SETTINGS;
  }

  const attr = data.attributes || data;

  const phoneRaw = attr.phone || attr.contact?.phone || DEFAULT_SITE_SETTINGS.contact.phone;
  const whatsappRaw =
    envWhatsApp ||
    attr.whatsappNumber ||
    attr.contact?.whatsappNumber ||
    DEFAULT_SITE_SETTINGS.contact.whatsappNumber;

  return {
    companyName: attr.companyName || DEFAULT_SITE_SETTINGS.companyName,
    tagline: attr.tagline || DEFAULT_SITE_SETTINGS.tagline,
    category: attr.category || DEFAULT_SITE_SETTINGS.category,
    description:
      attr.companyDescription ||
      attr.description ||
      DEFAULT_SITE_SETTINGS.description,
    contact: {
      phone: phoneRaw,
      phoneDisplay:
        attr.contact?.phoneDisplay || phoneRaw,
      whatsappNumber: whatsappRaw.replace(/\D/g, ""),
      whatsappDisplay: whatsappRaw,
      email: attr.email || attr.contact?.email || DEFAULT_SITE_SETTINGS.contact.email,
      address: attr.address || attr.contact?.address || DEFAULT_SITE_SETTINGS.contact.address,
      city: attr.city || attr.contact?.city || DEFAULT_SITE_SETTINGS.contact.city,
      state: attr.state || attr.contact?.state || DEFAULT_SITE_SETTINGS.contact.state,
      country: attr.country || attr.contact?.country || DEFAULT_SITE_SETTINGS.contact.country,
      workingHours:
        attr.contact?.workingHours || DEFAULT_SITE_SETTINGS.contact.workingHours,
    },
    socialLinks: {
      instagram:
        attr.instagramUrl ||
        attr.socialLinks?.instagram ||
        DEFAULT_SITE_SETTINGS.socialLinks?.instagram,
      facebook:
        attr.facebookUrl ||
        attr.socialLinks?.facebook ||
        DEFAULT_SITE_SETTINGS.socialLinks?.facebook,
    },
  };
}
