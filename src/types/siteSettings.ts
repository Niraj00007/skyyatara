export interface ContactInfo {
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string; // e.g. "919876543210" without symbols for wa.me link
  whatsappDisplay: string;
  email: string;
  address: string;
  city: string;
  state: string;
  country: string;
  workingHours: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  category: string;
  description: string;
  contact: ContactInfo;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}
