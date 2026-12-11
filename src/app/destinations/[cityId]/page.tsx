import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Destination } from "@/types/destination";
import {
  getDestinationBySlug,
  getDestinations,
} from "@/services/api/destinations";
import { getPackagesByDestination } from "@/services/api/packages";
import DestinationDetailView from "@/components/DestinationDetailView";
import { CITIES_DATA } from "@/data/travelData";

interface PageProps {
  params: Promise<{
    cityId: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { cityId } = await params;
  const rawId = (cityId || "goa").toLowerCase();
  const dest = await getDestinationBySlug(rawId);

  if (dest) {
    return {
      title: `${dest.name} Tour Packages | SkyYatraa — Your Journey, Our Passion`,
      description:
        dest.metaDescription ||
        dest.aboutText ||
        `Explore custom travel packages, sightseeing, and itineraries for ${dest.name} with SkyYatraa.`,
      openGraph: {
        title: `${dest.name} Packages — SkyYatraa`,
        description: dest.tagline || dest.description,
        images: [{ url: dest.heroImage }],
      },
    };
  }

  const legacyCity = CITIES_DATA[rawId];
  if (legacyCity) {
    return {
      title: `${legacyCity.name} Travel & Heritage | SkyYatraa`,
      description: legacyCity.description,
    };
  }

  return {
    title: "Destination Details | SkyYatraa",
    description: "Discover handcrafted India travel itineraries with SkyYatraa.",
  };
}

export default async function DestinationPage({ params }: PageProps) {
  const { cityId } = await params;
  const rawId = (cityId || "goa").toLowerCase();

  const [destination, packages, allDestinations] = await Promise.all([
    getDestinationBySlug(rawId),
    getPackagesByDestination(rawId),
    getDestinations(),
  ]);

  if (!destination) {
    // If not in primary CMS destinations, check legacy city dataset
    const legacyCity = CITIES_DATA[rawId];
    if (legacyCity) {
      const adaptedDestination = {
        id: legacyCity.id,
        slug: legacyCity.id,
        name: legacyCity.name,
        tagline: legacyCity.tagline,
        state: legacyCity.state,
        region: legacyCity.region as Destination["region"],
        heroImage: legacyCity.heroImage,
        overviewImage: legacyCity.overviewImage,
        avatarImage: legacyCity.avatarImage,
        description: legacyCity.description,
        aboutText: legacyCity.aboutText,
        bestTimeToVisit: legacyCity.sidebarDetails.bestTimeToVisit.peakSeason,
        idealDuration: legacyCity.stats.idealDuration,
        featuredPackageSlugs: [],
        sightseeingPlaces: legacyCity.attractions.map((a) => ({
          id: a.id,
          name: a.name,
          region: legacyCity.name,
          description: a.shortDesc || a.subtitle,
          image: a.heroImage,
          highlights: [a.architecturalStyle, a.builtIn],
        })),
        optionalActivities: [],
        gallery: legacyCity.attractions.flatMap((a) =>
          a.gallery.map((g) => ({ url: g.url, caption: g.caption }))
        ),
      };

      return (
        <DestinationDetailView
          destination={adaptedDestination}
          packages={packages}
          allDestinations={allDestinations}
        />
      );
    }

    notFound();
  }

  return (
    <DestinationDetailView
      destination={destination}
      packages={packages}
      allDestinations={allDestinations}
    />
  );
}
