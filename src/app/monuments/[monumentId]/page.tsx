"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { getMonumentById, CITIES_DATA } from "@/data/travelData";
import MonumentSection from "@/components/MonumentSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import AttractionsSection from "@/components/AttractionsSection";

export default function MonumentDetailPage() {
  const params = useParams<{ monumentId: string }>();
  const router = useRouter();
  const monumentId = (params?.monumentId || "baga-beach").toLowerCase();
  const monument = getMonumentById(monumentId);
  const city = CITIES_DATA[monument.cityId] || CITIES_DATA.goa;

  return (
    <main className="flex-1 bg-[#FBF9F2] pb-12">
      {/* Top Breadcrumb Bar */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 pt-5 pb-1 flex flex-wrap items-center justify-between gap-3">
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-[#6E6659]">
          <Link href="/" className="hover:text-[#12391D]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            href={`/destinations/${city.id}`}
            className="hover:text-[#12391D]"
          >
            {city.name}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#18221D]">{monument.name}</span>
        </nav>

        <Link
          href={`/destinations/${city.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12391D] hover:text-[#BD963D] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {city.name} Guide</span>
        </Link>
      </div>

      {/* Main Monument Section */}
      <MonumentSection
        monument={monument}
        siblingMonuments={city.attractions}
        onSelectMonument={(id) => router.push(`/monuments/${id}`)}
      />

      {/* Curated Experiences in that City */}
      <ExperiencesSection city={city} />

      {/* Other Attractions in that City */}
      <AttractionsSection city={city} />
    </main>
  );
}
