"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, MessageSquare } from "lucide-react";
import { CITIES_DATA, GLOBE_CITY_ORDER } from "@/data/travelData";
import GlobeSection from "@/components/GlobeSection";
import { useRouter } from "next/navigation";
import { useTravel } from "@/context/TravelContext";

const REGIONS = [
  "All",
  "West India",
  "Himalayas",
  "South India",
] as const;

export default function DestinationsIndexPage() {
  const router = useRouter();
  const { openEnquiryModal } = useTravel();
  const [activeRegion, setActiveRegion] = useState<string>("All");
  const [selectedCityId, setSelectedCityId] = useState<string>("goa");

  const cities = GLOBE_CITY_ORDER.map((id) => CITIES_DATA[id]);
  const filteredCities =
    activeRegion === "All"
      ? cities
      : cities.filter((c) => c.region === activeRegion);

  return (
    <main className="flex-1 bg-[#FBF9F2] pb-14">
      {/* Interactive Globe at Top */}
      <GlobeSection
        selectedCityId={selectedCityId}
        onSelectCity={(id) => {
          setSelectedCityId(id);
          router.push(`/destinations/${id}`);
        }}
      />

      {/* Destinations Directory Grid */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-8 pt-6">
        <div className="rounded-[28px] sm:rounded-[32px] bg-[#FBF9F2] border border-[#E6DEC8] shadow-[0_20px_60px_-20px_rgba(24,34,29,0.08)] p-5 sm:p-10 lg:p-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8C6D3F] mb-2">
                <Compass className="w-3.5 h-3.5 text-[#BD963D]" />
                Curated Destination Directory
              </span>
              <h1 className="font-serif-display text-[32px] sm:text-[44px] text-[#18221D] leading-tight">
                Explore Destinations with SkyYatraa
              </h1>
            </div>

            {/* Region Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {REGIONS.map((region) => {
                const isActive = activeRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setActiveRegion(region)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#12391D] text-white shadow-xs"
                        : "bg-[#F3ECE0] hover:bg-[#E7DDD0] text-[#3A352E] border border-[#E2D6C3]"
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCities.map((city) => (
              <div
                key={city.id}
                className="group rounded-2xl bg-[#FFFDF9] border border-[#E6DEC8] hover:border-[#BD963D] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between hover:-translate-y-1"
              >
                <Link href={`/destinations/${city.id}`} className="block relative h-56 w-full overflow-hidden bg-[#EFE6D5]">
                  <img
                    src={city.heroImage}
                    alt={city.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-[#FBF9F2] text-[11px] font-medium">
                    {city.region}
                  </span>
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <h2 className="font-serif-display text-2xl font-semibold">
                      {city.name}
                    </h2>
                    <p className="text-xs text-[#E5B869] font-medium">
                      {city.tagline}
                    </p>
                  </div>
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs sm:text-sm text-[#4A453D] leading-relaxed line-clamp-3">
                    {city.description}
                  </p>

                  <div className="pt-3 border-t border-[#EFE7D8] flex items-center justify-between gap-2">
                    <Link
                      href={`/destinations/${city.id}`}
                      className="text-xs font-bold text-[#12391D] hover:text-[#BD963D] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Explore Destination</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        openEnquiryModal({
                          destination: city.name,
                          package: `${city.name} Package`,
                        })
                      }
                      className="px-3 py-1.5 rounded-full bg-[#12391D] hover:bg-[#184332] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-3 h-3 text-[#E5B869]" />
                      <span>Enquire</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
