"use client";

import React, { useState } from "react";
import {
  Home,
  Landmark,
  Compass,
  Sparkles,
  Utensils,
  Plane,
  Sun,
  Play,
  ArrowRight,
} from "lucide-react";
import { CityData } from "@/data/travelData";
import { HighlightPillarIcon } from "./HeritageIcons";
import { useTravel } from "@/context/TravelContext";

interface CityOverviewSectionProps {
  city: CityData;
}

type SidebarTabId =
  | "overview"
  | "attractions"
  | "experiences"
  | "culture"
  | "food"
  | "reach"
  | "bestTime";

const SIDEBAR_ITEMS: {
  id: SidebarTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "attractions", label: "Top Attractions", icon: Landmark },
  { id: "experiences", label: "Experiences", icon: Compass },
  { id: "culture", label: "Local Culture", icon: Sparkles },
  { id: "food", label: "Food & Cuisine", icon: Utensils },
  { id: "reach", label: "How to Reach", icon: Plane },
  { id: "bestTime", label: "Best Time to Visit", icon: Sun },
];

export default function CityOverviewSection({
  city,
}: CityOverviewSectionProps) {
  const { openVideoModal } = useTravel();
  const [activeTab, setActiveTab] = useState<SidebarTabId>("overview");

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full py-6 sm:py-10 bg-[#FBF9F2]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="relative rounded-[28px] sm:rounded-[32px] bg-[#FBF9F2] border border-[#E6DEC8] shadow-[0_20px_60px_-20px_rgba(24,34,29,0.08)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
          {/* Left Sidebar Navigation (Cols 1-3) */}
          <div className="lg:col-span-3 bg-[#F6EFE4]/70 border-b lg:border-b-0 lg:border-r border-[#E6DEC8] p-4 sm:p-6 flex flex-row lg:flex-col gap-2 overflow-x-auto no-scrollbar">
            {SIDEBAR_ITEMS.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-[13px] sm:text-[14px] font-medium transition-all shrink-0 lg:w-full text-left cursor-pointer ${
                    isActive
                      ? "bg-[#12391D] text-[#FBF9F2] shadow-sm"
                      : "text-[#3A352E] hover:bg-[#EAE0CE] hover:text-[#18221D]"
                  }`}
                >
                  <IconComponent
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-[#E5B869]" : "text-[#8C6D3F]"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Center Content Area (Cols 4-8) */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between z-10">
            <div>
              {activeTab === "overview" && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F] block mb-2">
                    Destination Overview
                  </span>
                  <h2 className="font-serif-display text-[32px] sm:text-[42px] text-[#18221D] leading-tight">
                    About {city.name}
                  </h2>
                  <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#4A453D]">
                    {city.aboutText}
                  </p>
                </div>
              )}

              {activeTab === "attractions" && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F] block mb-2">
                    Architectural Wonders
                  </span>
                  <h2 className="font-serif-display text-[30px] sm:text-[38px] text-[#18221D] leading-tight">
                    Top Landmarks in {city.name}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#4A453D]">
                    Explore {city.attractions.length} curated heritage monuments in {city.name}, including{" "}
                    {city.attractions.map((a) => a.name).join(", ")}.
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToElement("city-attractions")}
                    className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#12391D] text-white text-xs font-semibold hover:bg-[#194735] transition-colors cursor-pointer"
                  >
                    Explore All Attractions
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {activeTab === "experiences" && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F] block mb-2">
                    Immersive Journeys
                  </span>
                  <h2 className="font-serif-display text-[30px] sm:text-[38px] text-[#18221D] leading-tight">
                    Curated {city.name} Experiences
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#4A453D]">
                    Immerse yourself in private palace tours, artisan bazaar walks, culinary trails, and ethical sanctuaries led by certified local historians.
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToElement("city-experiences")}
                    className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#12391D] text-white text-xs font-semibold hover:bg-[#194735] transition-colors cursor-pointer"
                  >
                    Browse Experiences
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {activeTab === "culture" && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F] block mb-2">
                    Local Heritage &amp; Craft
                  </span>
                  <h2 className="font-serif-display text-[26px] sm:text-[34px] text-[#18221D] leading-tight">
                    {city.sidebarDetails.localCulture.title}
                  </h2>
                  <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.65] text-[#4A453D]">
                    {city.sidebarDetails.localCulture.text}
                  </p>
                  <ul className="mt-3.5 space-y-1.5">
                    {city.sidebarDetails.localCulture.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#2A332D]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#BD963D] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "food" && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F] block mb-2">
                    Gastronomy
                  </span>
                  <h2 className="font-serif-display text-[26px] sm:text-[34px] text-[#18221D] leading-tight">
                    {city.sidebarDetails.foodCuisine.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#4A453D]">
                    {city.sidebarDetails.foodCuisine.text}
                  </p>
                  <div className="mt-3 space-y-2">
                    {city.sidebarDetails.foodCuisine.dishes.map((d) => (
                      <div
                        key={d.name}
                        className="p-2.5 rounded-xl bg-white/85 border border-[#E5DEC9]"
                      >
                        <p className="text-xs font-bold text-[#12391D]">
                          {d.name}
                        </p>
                        <p className="text-xs text-[#5C564B]">{d.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "reach" && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F] block mb-2">
                    Travel Logistics
                  </span>
                  <h2 className="font-serif-display text-[28px] sm:text-[36px] text-[#18221D] leading-tight">
                    How to Reach {city.name}
                  </h2>
                  <div className="mt-3 space-y-2.5 text-xs sm:text-sm text-[#4A453D]">
                    <div className="p-2.5 rounded-xl bg-white/85 border border-[#E5DEC9]">
                      <span className="font-bold text-[#12391D]">By Air: </span>
                      {city.sidebarDetails.howToReach.byAir}
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/85 border border-[#E5DEC9]">
                      <span className="font-bold text-[#12391D]">By Train: </span>
                      {city.sidebarDetails.howToReach.byTrain}
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/85 border border-[#E5DEC9]">
                      <span className="font-bold text-[#12391D]">By Road: </span>
                      {city.sidebarDetails.howToReach.byRoad}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "bestTime" && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F] block mb-2">
                    Seasonal Guide
                  </span>
                  <h2 className="font-serif-display text-[28px] sm:text-[36px] text-[#18221D] leading-tight">
                    Best Time to Visit {city.name}
                  </h2>
                  <div className="mt-3 space-y-2.5 text-xs sm:text-sm text-[#4A453D]">
                    <div className="p-3 rounded-xl bg-white/85 border border-[#E5DEC9]">
                      <span className="font-bold text-[#12391D]">
                        Peak Season:{" "}
                      </span>
                      {city.sidebarDetails.bestTimeToVisit.peakSeason}
                    </div>
                    <div className="p-3 rounded-xl bg-white/85 border border-[#E5DEC9]">
                      <span className="font-bold text-[#12391D]">Weather: </span>
                      {city.sidebarDetails.bestTimeToVisit.weather}
                    </div>
                    <div className="p-3 rounded-xl bg-white/85 border border-[#E5DEC9]">
                      <span className="font-bold text-[#12391D]">
                        Major Festivals:{" "}
                      </span>
                      {city.sidebarDetails.bestTimeToVisit.festivals}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4 Key Highlight Pillars at Bottom */}
            <div className="mt-8 pt-6 border-t border-[#E6DEC8] grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col items-start">
                <div className="w-11 h-11 rounded-full bg-[#F2E6D0] text-[#94682A] border border-[#E2CFAF] flex items-center justify-center mb-2">
                  <HighlightPillarIcon type="founded" className="w-5 h-5" />
                </div>
                <span className="text-[11px] text-[#6E6659]">Founded</span>
                <span className="text-[14px] font-bold text-[#18221D] mt-0.5">
                  {city.stats.founded}
                </span>
              </div>

              <div className="flex flex-col items-start">
                <div className="w-11 h-11 rounded-full bg-[#F2E6D0] text-[#94682A] border border-[#E2CFAF] flex items-center justify-center mb-2">
                  <HighlightPillarIcon type="knownFor" className="w-5 h-5" />
                </div>
                <span className="text-[11px] text-[#6E6659]">Known For</span>
                <span className="text-[14px] font-bold text-[#18221D] mt-0.5">
                  {city.stats.knownFor}
                </span>
              </div>

              <div className="flex flex-col items-start">
                <div className="w-11 h-11 rounded-full bg-[#F2E6D0] text-[#94682A] border border-[#E2CFAF] flex items-center justify-center mb-2">
                  <HighlightPillarIcon type="language" className="w-5 h-5" />
                </div>
                <span className="text-[11px] text-[#6E6659]">Language</span>
                <span className="text-[14px] font-bold text-[#18221D] mt-0.5">
                  {city.stats.language}
                </span>
              </div>

              <div className="flex flex-col items-start">
                <div className="w-11 h-11 rounded-full bg-[#F2E6D0] text-[#94682A] border border-[#E2CFAF] flex items-center justify-center mb-2">
                  <HighlightPillarIcon type="duration" className="w-5 h-5" />
                </div>
                <span className="text-[11px] text-[#6E6659]">Ideal Duration</span>
                <span className="text-[14px] font-bold text-[#18221D] mt-0.5">
                  {city.stats.idealDuration}
                </span>
              </div>
            </div>
          </div>

          {/* Right Blended Image with Video Trigger (Cols 9-12) */}
          <div className="lg:col-span-4 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full overflow-hidden">
            <img
              src={city.overviewImage}
              alt={`About ${city.name}`}
              className="w-full h-full object-cover object-center"
            />
            <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#FBF9F2] via-[#FBF9F2]/65 to-transparent pointer-events-none" />
            <div className="lg:hidden absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FBF9F2] to-transparent pointer-events-none" />

            <div className="absolute inset-0 flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  openVideoModal(
                    `About ${city.name} — Heritage Documentary`,
                    city.aboutText,
                    city.overviewImage
                  )
                }
                aria-label={`Play ${city.name} overview film`}
                className="w-15 h-15 sm:w-16 sm:h-16 rounded-full bg-[#18221D]/70 hover:bg-[#12391D] text-white backdrop-blur-md border-2 border-white/80 flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 cursor-pointer"
              >
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
