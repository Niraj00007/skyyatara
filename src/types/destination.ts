export interface SightseeingPlace {
  id: string;
  name: string;
  region?: string; // e.g. "North Goa", "South Goa", "Pilgrimage Dham"
  description: string;
  image: string;
  highlights?: string[];
  bestTime?: string;
}

export interface OptionalActivity {
  id: string;
  title: string;
  description: string;
  priceNote?: string;
  image?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  mealsIncluded?: string[];
  overnightStay?: string;
}

export interface GalleryPhoto {
  url: string;
  caption: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  state: string;
  region: "West India" | "Himalayas" | "South India" | "North India" | "Spiritual";
  heroImage: string;
  overviewImage?: string;
  avatarImage?: string;
  description: string;
  aboutText: string;
  bestTimeToVisit: string;
  idealDuration: string;
  sightseeingPlaces: SightseeingPlace[];
  optionalActivities: OptionalActivity[];
  gallery: GalleryPhoto[];
  featuredPackageSlugs: string[];
  metaTitle?: string;
  metaDescription?: string;
}
