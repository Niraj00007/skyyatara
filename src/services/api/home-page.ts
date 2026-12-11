import { strapiFetch, getStrapiMediaUrl } from "./client";

export interface HomePageData {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  aboutSectionTitle: string;
  aboutSectionDescription: string;
  aboutSectionImage: string;
  ctaTitle: string;
  ctaDescription: string;
}

export const DEFAULT_HOMEPAGE_DATA: HomePageData = {
  heroTitle: "EXPLORE A NEW WORLD. EXPERIENCE INDIA.",
  heroSubtitle:
    "Your Journey, Our Passion. Curated couple getaways, spiritual Himalayan pilgrimages & bespoke holidays.",
  heroImage: "/images/hero-globe-india.jpg",
  aboutSectionTitle: "Five Millennia of Living Heritage",
  aboutSectionDescription:
    "SkyYatraa crafts private, memorable journeys across the Indian subcontinent.",
  aboutSectionImage: "/images/city-kerala.jpg",
  ctaTitle: "Plan Your Journey with SkyYatraa",
  ctaDescription:
    "Get instant quotes, customized itineraries, hotel details, and transparent pricing directly from our travel consultants over WhatsApp.",
};

interface StrapiHomePageRecord {
  attributes?: StrapiHomePageRecord;
  heroTitle?: string;
  heroSubtitle?: string;
  heroImage?: string | { data?: { attributes?: { url?: string } }; url?: string };
  aboutSectionTitle?: string;
  aboutSectionDescription?: string;
  aboutSectionImage?: string | { data?: { attributes?: { url?: string } }; url?: string };
  ctaTitle?: string;
  ctaDescription?: string;
}

export async function getHomePageData(): Promise<HomePageData> {
  const { data, error } = await strapiFetch<StrapiHomePageRecord>("home-page", {
    params: {
      populate: "*",
    },
  });

  if (error || !data) {
    return DEFAULT_HOMEPAGE_DATA;
  }

  const attr = data.attributes || data;

  const rawHero = attr.heroImage;
  const heroUrl =
    typeof rawHero === "string"
      ? rawHero
      : rawHero?.data?.attributes?.url || rawHero?.url || null;

  const rawAbout = attr.aboutSectionImage;
  const aboutUrl =
    typeof rawAbout === "string"
      ? rawAbout
      : rawAbout?.data?.attributes?.url || rawAbout?.url || null;

  return {
    heroTitle: attr.heroTitle || DEFAULT_HOMEPAGE_DATA.heroTitle,
    heroSubtitle: attr.heroSubtitle || DEFAULT_HOMEPAGE_DATA.heroSubtitle,
    heroImage: heroUrl
      ? getStrapiMediaUrl(heroUrl)
      : DEFAULT_HOMEPAGE_DATA.heroImage,
    aboutSectionTitle:
      attr.aboutSectionTitle || DEFAULT_HOMEPAGE_DATA.aboutSectionTitle,
    aboutSectionDescription:
      attr.aboutSectionDescription ||
      DEFAULT_HOMEPAGE_DATA.aboutSectionDescription,
    aboutSectionImage: aboutUrl
      ? getStrapiMediaUrl(aboutUrl)
      : DEFAULT_HOMEPAGE_DATA.aboutSectionImage,
    ctaTitle: attr.ctaTitle || DEFAULT_HOMEPAGE_DATA.ctaTitle,
    ctaDescription: attr.ctaDescription || DEFAULT_HOMEPAGE_DATA.ctaDescription,
  };
}
