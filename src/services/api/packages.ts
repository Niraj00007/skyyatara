import { TravelPackage } from "@/types/package";
import { SEED_PACKAGES } from "@/services/mock/seedData";
import { strapiFetch, getStrapiMediaUrl } from "./client";

interface StrapiMediaField {
  url?: string;
  data?: {
    attributes?: {
      url?: string;
    };
  };
}

interface StrapiItineraryField {
  day?: number;
  dayNumber?: number;
  title?: string;
  description?: string;
}

interface StrapiDestinationRelation {
  name?: string;
  slug?: string;
  data?: {
    id?: number | string;
    attributes?: {
      name?: string;
      slug?: string;
    };
  };
}

interface StrapiPackageRecord {
  id?: string | number;
  documentId?: string;
  slug?: string;
  destinationSlug?: string;
  destinationName?: string;
  destination?: string | StrapiDestinationRelation;
  name?: string;
  packageType?: string;
  duration?: string;
  durationNights?: number | string;
  durationDays?: number | string;
  nights?: number | string;
  days?: number | string;
  price?: number | string;
  priceFormatted?: string;
  priceLabel?: string;
  currency?: string;
  pricingBasis?: string;
  isPriceOnRequest?: boolean;
  shortDescription?: string;
  fullDescription?: string;
  description?: string;
  heroImage?: StrapiMediaField | string;
  coverImage?: StrapiMediaField | string;
  inclusions?: Array<string | { title?: string; name?: string }>;
  exclusions?: Array<string | { title?: string; name?: string }>;
  itinerary?: StrapiItineraryField[];
  isFeatured?: boolean;
  featured?: boolean;
  active?: boolean;
  attributes?: StrapiPackageRecord;
}

function formatPricingBasis(raw?: string): string {
  if (!raw) return "per person";
  switch (raw) {
    case "per_couple":
      return "per couple";
    case "per_person":
      return "per person";
    case "per_group":
      return "per group";
    case "per_package":
      return "per package";
    case "on_request":
      return "on request";
    default:
      return raw.replace(/_/g, " ");
  }
}

function formatPackageType(raw?: string): TravelPackage["packageType"] {
  if (!raw) return "Custom Tour";
  switch (raw.toLowerCase()) {
    case "couple":
      return "Couple Package";
    case "group":
      return "Group Tour";
    case "family":
      return "Family Package";
    case "pilgrimage":
      return "Group Tour";
    default:
      return "Custom Tour";
  }
}

/**
 * Normalizes raw Strapi package entry into frontend TravelPackage type
 */
function normalizeStrapiPackage(
  item: StrapiPackageRecord | null | undefined
): TravelPackage | null {
  if (!item) return null;
  const attr = item.attributes || item;

  const destinationRelation =
    typeof attr.destination === "object" && attr.destination !== null
      ? attr.destination
      : undefined;
  const destAttrs = destinationRelation?.data?.attributes;
  const destSlug =
    attr.destinationSlug ||
    destAttrs?.slug ||
    destinationRelation?.slug ||
    (typeof attr.destination === "string" ? attr.destination : "goa");
  const destName =
    attr.destinationName ||
    destAttrs?.name ||
    destinationRelation?.name ||
    (destSlug === "goa" ? "Goa" : destSlug === "char-dham" ? "Char Dham" : "India");

  const nights = Number(attr.durationNights || attr.nights || 3);
  const days = Number(attr.durationDays || attr.days || 4);
  const durationStr =
    attr.duration || `${nights} Nights / ${days} Days`;

  const rawImage = attr.coverImage || attr.heroImage;
  const imageCandidate =
    typeof rawImage === "string"
      ? rawImage
      : rawImage?.data?.attributes?.url || rawImage?.url || null;

  const isPriceOnReq =
    attr.isPriceOnRequest ||
    attr.pricingBasis === "on_request" ||
    attr.priceLabel === "Price on Request" ||
    !attr.price;

  const priceNum = attr.price ? Number(attr.price) : undefined;
  const formattedPrice =
    attr.priceLabel ||
    attr.priceFormatted ||
    (priceNum ? `₹${priceNum.toLocaleString("en-IN")}` : "Price on Request");

  return {
    id: String(item.documentId || item.id || attr.slug),
    slug: attr.slug || String(item.id),
    destinationSlug: destSlug,
    destinationName: destName,
    name: attr.name || "Untitled Tour Package",
    packageType: formatPackageType(attr.packageType),
    duration: durationStr,
    nights,
    days,
    price: priceNum,
    priceFormatted: formattedPrice,
    pricingBasis: formatPricingBasis(attr.pricingBasis),
    isPriceOnRequest: isPriceOnReq,
    shortDescription: attr.shortDescription || "",
    fullDescription: attr.fullDescription || attr.description || "",
    heroImage: getStrapiMediaUrl(imageCandidate),
    inclusions: Array.isArray(attr.inclusions)
      ? attr.inclusions.map((inc) =>
          typeof inc === "string" ? inc : inc.title || inc.name || ""
        )
      : [],
    exclusions: Array.isArray(attr.exclusions)
      ? attr.exclusions.map((exc) =>
          typeof exc === "string" ? exc : exc.title || exc.name || ""
        )
      : [],
    itinerary: Array.isArray(attr.itinerary)
      ? attr.itinerary.map((d: StrapiItineraryField, idx: number) => ({
          day: d.dayNumber || d.day || idx + 1,
          title: d.title || `Day ${idx + 1}`,
          description: d.description || "",
        }))
      : undefined,
    isFeatured: Boolean(attr.isFeatured || attr.featured),
  };
}

/**
 * Fetch all travel packages from Strapi CMS
 */
export async function getAllPackages(): Promise<TravelPackage[]> {
  // Try /packages endpoint alias or /travel-packages
  const { data, error } = await strapiFetch<StrapiPackageRecord[]>(
    "travel-packages",
    {
      params: {
        populate: "*",
      },
    }
  );

  if (error || !data || !Array.isArray(data) || data.length === 0) {
    return SEED_PACKAGES;
  }

  const normalized = data
    .map(normalizeStrapiPackage)
    .filter((p): p is TravelPackage => p !== null);

  return normalized.length > 0 ? normalized : SEED_PACKAGES;
}

/**
 * Fetch featured packages for homepage cards
 */
export async function getFeaturedPackages(): Promise<TravelPackage[]> {
  const all = await getAllPackages();
  const featured = all.filter((p) => p.isFeatured);
  return featured.length > 0 ? featured : all.slice(0, 2);
}

/**
 * Fetch packages corresponding to a specific destination slug
 */
export async function getPackagesByDestination(
  destinationSlug: string
): Promise<TravelPackage[]> {
  const all = await getAllPackages();
  const filtered = all.filter(
    (p) => p.destinationSlug.toLowerCase() === destinationSlug.toLowerCase()
  );
  return filtered;
}

/**
 * Fetch a single package by slug
 */
export async function getPackageBySlug(
  slug: string
): Promise<TravelPackage | null> {
  const normalizedSlug = slug.toLowerCase().trim();

  // Try direct route /packages/:slug
  const { data, error } = await strapiFetch<StrapiPackageRecord>(
    `packages/${normalizedSlug}`,
    {
      params: {
        populate: "*",
      },
    }
  );

  if (!error && data) {
    const pkg = normalizeStrapiPackage(data);
    if (pkg) return pkg;
  }

  const all = await getAllPackages();
  return all.find((p) => p.slug.toLowerCase() === normalizedSlug) || null;
}
