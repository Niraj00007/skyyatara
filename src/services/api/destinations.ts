import { Destination } from "@/types/destination";
import { SEED_DESTINATIONS } from "@/services/mock/seedData";
import { strapiFetch, getStrapiMediaUrl } from "./client";

interface StrapiMediaField {
  url?: string;
  data?: {
    attributes?: {
      url?: string;
    };
  };
}

interface StrapiSightseeingField {
  id?: string;
  name?: string;
  region?: string;
  description?: string;
  shortDescription?: string;
  image?: StrapiMediaField | string;
  highlights?: string[];
  bestTime?: string;
}

interface StrapiActivityField {
  id?: string;
  name?: string;
  title?: string;
  description?: string;
  priceNote?: string;
  additionalPrice?: number | string;
  pricingBasis?: string;
  image?: StrapiMediaField | string;
}

interface StrapiGalleryField {
  photo?: StrapiMediaField;
  url?: string;
  caption?: string;
}

interface StrapiDestinationRecord {
  id?: string | number;
  documentId?: string;
  slug?: string;
  name?: string;
  tagline?: string;
  state?: string;
  region?: Destination["region"];
  heroImage?: StrapiMediaField | string;
  overviewImage?: StrapiMediaField | string;
  avatarImage?: StrapiMediaField | string;
  description?: string;
  shortDescription?: string;
  aboutText?: string;
  bestTimeToVisit?: string;
  idealDuration?: string;
  sightseeingLocations?: StrapiSightseeingField[];
  sightseeingPlaces?: StrapiSightseeingField[];
  optionalActivities?: StrapiActivityField[];
  gallery?: Array<StrapiGalleryField | StrapiMediaField>;
  featuredPackageSlugs?: string[];
  packages?: unknown[];
  metaTitle?: string;
  metaDescription?: string;
  seoTitle?: string;
  seoDescription?: string;
  attributes?: StrapiDestinationRecord;
}

/**
 * Normalizes a raw Strapi destination entry into the frontend Destination type
 */
function normalizeStrapiDestination(
  item: StrapiDestinationRecord | null | undefined
): Destination | null {
  if (!item) return null;
  const attr = item.attributes || item;

  const rawSightseeing =
    attr.sightseeingLocations || attr.sightseeingPlaces || [];
  const rawActivities = attr.optionalActivities || [];
  const rawGallery = attr.gallery || [];

  return {
    id: String(item.documentId || item.id || attr.slug),
    slug: attr.slug || String(item.id),
    name: attr.name || "Untitled Destination",
    tagline: attr.tagline || attr.shortDescription || "",
    state: attr.state || "India",
    region: attr.region || "North India",
    heroImage: getStrapiMediaUrl(
      (typeof attr.heroImage === "string"
        ? attr.heroImage
        : attr.heroImage?.data?.attributes?.url || attr.heroImage?.url) || null
    ),
    overviewImage: getStrapiMediaUrl(
      (typeof attr.overviewImage === "string"
        ? attr.overviewImage
        : attr.overviewImage?.data?.attributes?.url ||
          attr.overviewImage?.url) || null
    ),
    avatarImage: getStrapiMediaUrl(
      (typeof attr.avatarImage === "string"
        ? attr.avatarImage
        : attr.avatarImage?.data?.attributes?.url ||
          attr.avatarImage?.url) || null
    ),
    description: attr.description || attr.shortDescription || "",
    aboutText: attr.aboutText || attr.description || "",
    bestTimeToVisit: attr.bestTimeToVisit || "October to April",
    idealDuration: attr.idealDuration || "3 to 5 Days",
    sightseeingPlaces: Array.isArray(rawSightseeing)
      ? rawSightseeing.map((p: StrapiSightseeingField, idx: number) => ({
          id: p.id || `sight-${idx}`,
          name: p.name || "",
          region: p.region || "",
          description: p.description || p.shortDescription || "",
          image: getStrapiMediaUrl(
            (typeof p.image === "string"
              ? p.image
              : p.image?.data?.attributes?.url || p.image?.url) || null
          ),
          highlights: p.highlights || [],
          bestTime: p.bestTime,
        }))
      : [],
    optionalActivities: Array.isArray(rawActivities)
      ? rawActivities.map((a: StrapiActivityField, idx: number) => ({
          id: a.id || `act-${idx}`,
          title: a.title || a.name || "",
          description: a.description || "",
          priceNote:
            a.priceNote ||
            (a.additionalPrice
              ? `+₹${Number(a.additionalPrice).toLocaleString("en-IN")}${
                  a.pricingBasis ? ` / ${a.pricingBasis}` : ""
                }`
              : "Available on request"),
          image: getStrapiMediaUrl(
            (typeof a.image === "string"
              ? a.image
              : a.image?.data?.attributes?.url || a.image?.url) || null
          ),
        }))
      : [],
    gallery: Array.isArray(rawGallery)
      ? rawGallery.map((g: StrapiGalleryField | StrapiMediaField | Record<string, unknown>) => {
          const item = g as Record<string, unknown>;
          const photo = item.photo as Record<string, unknown> | undefined;
          const photoData = photo?.data as Record<string, unknown> | undefined;
          const photoAttrs = photoData?.attributes as Record<string, unknown> | undefined;
          const photoUrl = (photoAttrs?.url || photo?.url || item.url || null) as string | null;
          return {
            url: getStrapiMediaUrl(photoUrl),
            caption: (item.caption as string) || attr.name || "",
          };
        })
      : [],
    featuredPackageSlugs: Array.isArray(attr.featuredPackageSlugs)
      ? attr.featuredPackageSlugs
      : [],
    metaTitle: attr.metaTitle || attr.seoTitle,
    metaDescription: attr.metaDescription || attr.seoDescription,
  };
}

/**
 * Fetch all published destinations from Strapi CMS
 * Falls back to local seed data if Strapi is not reachable.
 */
export async function getDestinations(): Promise<Destination[]> {
  const { data, error } = await strapiFetch<StrapiDestinationRecord[]>(
    "destinations",
    {
      params: {
        populate: "*",
      },
    }
  );

  if (error || !data || !Array.isArray(data) || data.length === 0) {
    return SEED_DESTINATIONS;
  }

  const normalized = data
    .map(normalizeStrapiDestination)
    .filter((d): d is Destination => d !== null);

  return normalized.length > 0 ? normalized : SEED_DESTINATIONS;
}

/**
 * Fetch a single destination by its slug
 */
export async function getDestinationBySlug(
  slug: string
): Promise<Destination | null> {
  const normalizedSlug = slug.toLowerCase().trim();

  // Try direct route /destinations/:slug
  const { data: directData, error: directError } =
    await strapiFetch<StrapiDestinationRecord>(`destinations/${normalizedSlug}`, {
      params: {
        populate: "*",
      },
    });

  if (!directError && directData) {
    const destination = normalizeStrapiDestination(directData);
    if (destination) return destination;
  }

  // Fallback to query with filters[slug]
  const { data, error } = await strapiFetch<StrapiDestinationRecord[]>(
    "destinations",
    {
      params: {
        "filters[slug][$eq]": normalizedSlug,
        populate: "*",
      },
    }
  );

  if (!error && data && Array.isArray(data) && data.length > 0) {
    const destination = normalizeStrapiDestination(data[0]);
    if (destination) return destination;
  }

  // Graceful fallback to seed data
  const fallback = SEED_DESTINATIONS.find(
    (d) => d.slug.toLowerCase() === normalizedSlug
  );

  return fallback || null;
}
