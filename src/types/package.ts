export interface PackageInclusion {
  title: string;
  isIncluded: boolean;
}

export interface TravelPackage {
  id: string;
  slug: string;
  destinationSlug: string;
  destinationName: string;
  name: string;
  packageType: "Couple Package" | "Group Tour" | "Custom Tour" | "Family Package";
  duration: string; // e.g. "3 Nights / 4 Days"
  nights: number;
  days: number;
  price?: number; // In INR; optional if price is on request
  priceFormatted?: string; // e.g. "₹20,000"
  pricingBasis?: string; // e.g. "per couple", "per person", "on request"
  isPriceOnRequest?: boolean;
  route?: string;
  shortDescription: string;
  fullDescription?: string;
  heroImage: string;
  inclusions: string[];
  exclusions?: string[];
  itinerary?: {
    day: number;
    title: string;
    description: string;
  }[];
  isFeatured?: boolean;
}
