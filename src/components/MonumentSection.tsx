"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Landmark,
  Compass,
  Globe,
  Play,
  Calendar,
  Clock,
  Ticket,
  Sparkles,
} from "lucide-react";
import { MonumentDetail, CITIES_DATA } from "@/data/travelData";
import { useTravel } from "@/context/TravelContext";

interface MonumentSectionProps {
  monument: MonumentDetail;
  siblingMonuments?: MonumentDetail[];
  onSelectMonument?: (monumentId: string) => void;
}

const MONUMENT_TABS = [
  { id: "overview", label: "Overview" },
  { id: "history", label: "History" },
  { id: "architecture", label: "Architecture" },
  { id: "photos", label: "Photos" },
  { id: "visitor", label: "Visitor Info" },
] as const;

export default function MonumentSection({
  monument,
  siblingMonuments,
  onSelectMonument,
}: MonumentSectionProps) {
  const router = useRouter();
  const { openVideoModal, updateDraftBooking } =
    useTravel();
  const [activeTab, setActiveTab] =
    useState<(typeof MONUMENT_TABS)[number]["id"]>("overview");
  const [selectedGallery, setSelectedGallery] = useState<{
    monumentId: string;
    url: string | null;
  }>({
    monumentId: monument.id,
    url: null,
  });

  const mainImage =
    (selectedGallery.monumentId === monument.id && selectedGallery.url) ||
    monument.heroImage;
  const cityObj = CITIES_DATA[monument.cityId] || CITIES_DATA.goa;
  const monumentsList = siblingMonuments || cityObj.attractions;

  const handleBookGuidedVisit = () => {
    const firstCityExp =
      cityObj.experiences[0]?.id || "goa-couple-package";
    updateDraftBooking({ experienceId: firstCityExp });
    router.push(`/booking?experience=${firstCityExp}`);
  };

  return (
    <section className="relative w-full py-6 sm:py-10 bg-[#FBF9F2]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="relative rounded-[28px] sm:rounded-[32px] bg-[#FBF9F2] border border-[#E6DEC8] shadow-[0_20px_60px_-20px_rgba(24,34,29,0.08)] overflow-hidden">
          {/* Top Monument Switcher Bar */}
          {monumentsList.length > 1 && (
            <div className="px-5 sm:px-12 pt-5 pb-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE7D8]">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F]">
                Featured Monument Spotlight • {cityObj.name}
              </span>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                {monumentsList.map((m) => {
                  const isCurrent = m.id === monument.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        if (onSelectMonument) {
                          onSelectMonument(m.id);
                        } else {
                          router.push(`/monuments/${m.id}`);
                        }
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all shrink-0 cursor-pointer ${
                        isCurrent
                          ? "bg-[#12391D] text-white"
                          : "bg-[#F2ECE1] hover:bg-[#E5DBC9] text-[#4A453D]"
                      }`}
                    >
                      {m.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Main Split Monument Showcase */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[460px] items-center">
            {/* Left Column Monument Details (Cols 1-6) */}
            <div className="lg:col-span-6 p-6 sm:p-12 lg:pl-14 lg:pr-8 z-10 flex flex-col justify-between order-2 lg:order-1">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-serif-display text-[36px] sm:text-[52px] text-[#18221D] leading-[1.08]">
                      {monument.name}
                    </h2>
                    <p className="font-serif-display text-[19px] sm:text-[24px] text-[#BD963D] mt-1">
                      {monument.subtitle}
                    </p>
                  </div>

                  
                </div>

                <div className="mt-3 inline-flex items-center gap-1.5 text-[14px] text-[#5C564B]">
                  <MapPin className="w-4 h-4 text-[#94682A] shrink-0" />
                  <span>{monument.location}</span>
                </div>

                {/* Tab Content Area */}
                <div className="mt-5 min-h-[115px]">
                  {activeTab === "overview" && (
                    <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#3A352E] max-w-[500px]">
                      {monument.description}
                    </p>
                  )}

                  {activeTab === "history" && (
                    <div className="p-4 rounded-2xl bg-white/90 border border-[#E5DEC9]">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F] mb-1">
                        History and local context
                      </p>
                      <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#3A352E]">
                        {monument.history}
                      </p>
                    </div>
                  )}

                  {activeTab === "architecture" && (
                    <div className="p-4 rounded-2xl bg-white/90 border border-[#E5DEC9]">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F] mb-1">
                        Architectural Craftsmanship &amp; Design
                      </p>
                      <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#3A352E]">
                        {monument.architecture}
                      </p>
                    </div>
                  )}

                  {activeTab === "photos" && (
                    <div className="grid grid-cols-3 gap-3">
                      {monument.gallery.map((g, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setSelectedGallery({
                              monumentId: monument.id,
                              url: g.url,
                            })
                          }
                          className="group relative rounded-xl overflow-hidden border border-[#BD963D] h-24 cursor-pointer"
                        >
                          <img
                            src={g.url}
                            alt={g.caption}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                          <span className="absolute inset-x-0 bottom-0 bg-black/65 text-white text-[10px] px-1.5 py-0.5 truncate">
                            {g.caption}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {activeTab === "visitor" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="p-2.5 rounded-xl bg-white/90 border border-[#E5DEC9] flex items-start gap-2">
                        <Clock className="w-4 h-4 text-[#BD963D] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#18221D] block">
                            Opening Hours
                          </span>
                          <span className="text-[#5C564B]">
                            {monument.visitorInfo.timings}
                          </span>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/90 border border-[#E5DEC9] flex items-start gap-2">
                        <Ticket className="w-4 h-4 text-[#BD963D] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#18221D] block">
                            Entry Tariff
                          </span>
                          <span className="text-[#5C564B]">
                            {monument.visitorInfo.entryFee}
                          </span>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/90 border border-[#E5DEC9] flex items-start gap-2 sm:col-span-2">
                        <Sparkles className="w-4 h-4 text-[#BD963D] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#18221D]">
                            Best Light for Photography:{" "}
                          </span>
                          <span className="text-[#5C564B]">
                            {monument.visitorInfo.bestTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 3 Metadata Badges Row */}
                <div className="mt-7 sm:mt-8 pt-6 border-t border-[#E6DEC8] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F2E6D0] text-[#94682A] border border-[#E2CFAF] flex items-center justify-center shrink-0">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#6E6659]">
                        Built in
                      </span>
                      <span className="block text-[14px] font-bold text-[#18221D]">
                        {monument.builtIn}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:border-l sm:border-[#DFD5C3] sm:pl-5">
                    <div className="w-10 h-10 rounded-xl bg-[#F2E6D0] text-[#94682A] border border-[#E2CFAF] flex items-center justify-center shrink-0">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#6E6659]">
                        Architectural Style
                      </span>
                      <span className="block text-[14px] font-bold text-[#18221D]">
                        {monument.architecturalStyle}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:border-l sm:border-[#DFD5C3] sm:pl-5">
                    <div className="w-10 h-10 rounded-xl bg-[#F2E6D0] text-[#94682A] border border-[#E2CFAF] flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#6E6659]">
                        UNESCO
                      </span>
                      <span className="block text-[14px] font-bold text-[#18221D]">
                        {monument.unescoStatus}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Monument Visual + 3 Stacked Gallery Thumbnails (Cols 7-12) */}
            <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[420px] lg:h-[490px] overflow-hidden flex items-end lg:items-center justify-end order-1 lg:order-2">
              <img
                src={mainImage}
                alt={monument.name}
                className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700"
              />
              <div className="hidden lg:block absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#FBF9F2] via-[#FBF9F2]/75 to-transparent pointer-events-none" />
              <div className="lg:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FBF9F2] to-transparent pointer-events-none" />

              {/* Center Play Video Button */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <button
                  type="button"
                  onClick={() =>
                    openVideoModal(
                      `${monument.name} — ${monument.subtitle}`,
                      monument.description,
                      monument.heroImage
                    )
                  }
                  aria-label={`Watch ${monument.name} architectural tour`}
                  className="pointer-events-auto w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-[#18221D]/75 hover:bg-[#12391D] text-white border-2 border-white/85 flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer"
                >
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </button>
              </div>

              {/* Right-Side Stacked 3 Gallery Thumbnails */}
              <div className="relative z-20 p-4 sm:pr-7 sm:py-6 flex flex-row lg:flex-col gap-2.5 sm:gap-3.5">
                {monument.gallery.map((thumb, idx) => {
                  const isThumbActive = mainImage === thumb.url;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setSelectedGallery({
                          monumentId: monument.id,
                          url: thumb.url,
                        })
                      }
                      title={thumb.caption}
                      className={`w-20 h-16 sm:w-28 sm:h-21 rounded-2xl p-1 bg-white/95 shadow-xl transition-all duration-300 cursor-pointer overflow-hidden ${
                        isThumbActive
                          ? "ring-3 ring-[#BD963D] lg:-translate-x-1.5 scale-105"
                          : "lg:hover:-translate-x-1 opacity-95 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={thumb.url}
                        alt={thumb.caption}
                        className="w-full h-full rounded-xl object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Navigation Tabs Bar */}
          <div className="px-5 sm:px-14 bg-[#F6EFE4]/80 border-t border-[#E6DEC8] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5 sm:gap-10 overflow-x-auto no-scrollbar">
              {MONUMENT_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative py-4 text-[13px] sm:text-[15px] font-medium transition-colors shrink-0 cursor-pointer ${
                      isActive
                        ? "text-[#18221D] font-semibold"
                        : "text-[#6E6659] hover:text-[#18221D]"
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-[#BD963D]" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleBookGuidedVisit}
              className="my-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#12391D] hover:bg-[#194735] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#E5B869]" />
              Book Guided Tour
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
