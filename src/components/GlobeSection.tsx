"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Compass,
  ArrowRight,
} from "lucide-react";
import { CITIES_DATA, GLOBE_CITY_ORDER } from "@/data/travelData";

interface GlobeSectionProps {
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
}

export default function GlobeSection({
  selectedCityId,
  onSelectCity,
}: GlobeSectionProps) {
  const [cityFilter, setCityFilter] = useState("");

  const orderedCities = GLOBE_CITY_ORDER.map((id) => CITIES_DATA[id]);
  const filteredCarouselCities = cityFilter.trim()
    ? orderedCities.filter(
        (c) =>
          c.name.toLowerCase().includes(cityFilter.toLowerCase()) ||
          c.state.toLowerCase().includes(cityFilter.toLowerCase())
      )
    : orderedCities;

  const handleCycleLeft = () => {
    const currentIdx = GLOBE_CITY_ORDER.indexOf(
      selectedCityId as (typeof GLOBE_CITY_ORDER)[number]
    );
    const prevIdx =
      (currentIdx - 1 + GLOBE_CITY_ORDER.length) % GLOBE_CITY_ORDER.length;
    onSelectCity(GLOBE_CITY_ORDER[prevIdx]);
  };

  const handleCycleRight = () => {
    const currentIdx = GLOBE_CITY_ORDER.indexOf(
      selectedCityId as (typeof GLOBE_CITY_ORDER)[number]
    );
    const nextIdx = (currentIdx + 1) % GLOBE_CITY_ORDER.length;
    onSelectCity(GLOBE_CITY_ORDER[nextIdx]);
  };

  const selectedCity = CITIES_DATA[selectedCityId] || CITIES_DATA.goa;

  return (
    <section id="discover-map" className="relative w-full py-6 sm:py-10 bg-[#FBF9F2]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="relative rounded-[28px] sm:rounded-[32px] bg-[#FBF9F2] border border-[#E6DEC8] shadow-[0_20px_60px_-20px_rgba(24,34,29,0.08)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Column Copy & Search Input (Cols 1-5) */}
            <div className="lg:col-span-5 relative z-20 px-6 sm:px-10 lg:pl-12 xl:pl-14 lg:pr-4 pt-8 pb-4 lg:py-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8C6D3F] mb-3">
                <Compass className="w-4 h-4 text-[#BD963D]" />
                Interactive Destination Map
              </span>

              <h2 className="font-serif-display text-[34px] sm:text-[46px] lg:text-[48px] leading-[1.12] text-[#18221D]">
                Discover
                <br />
                India on a Map
              </h2>

              <p className="mt-3.5 text-base sm:text-[17px] leading-[1.65] text-[#5C564B] max-w-[420px]">
                Explore and select any city to begin your journey.
              </p>

              {/* Search a City Pill */}
              <div className="mt-7 w-full max-w-[400px] sm:max-w-[430px]">
                <div className="flex items-center bg-white rounded-full px-5 py-3.5 border border-[#E5DEC9] shadow-xs focus-within:border-[#BD963D] focus-within:ring-2 focus-within:ring-[#BD963D]/20 transition-all">
                  <Search className="w-4.5 h-4.5 text-[#6E6659] mr-3 shrink-0" />
                  <input
                    type="text"
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    placeholder="Search any Indian city..."
                    className="w-full bg-transparent text-[15px] text-[#18221D] placeholder:text-[#8E8577] focus:outline-none min-w-0"
                  />
                  {cityFilter && (
                    <button
                      type="button"
                      onClick={() => setCityFilter("")}
                      className="text-xs text-[#8C6D3F] hover:text-[#18221D] ml-2 font-medium cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Selected City Quick Card */}
              <div className="mt-6 p-4 sm:p-4.5 rounded-2xl bg-white/95 backdrop-blur-sm border border-[#E5DEC9] shadow-sm w-full max-w-[400px] sm:max-w-[430px]">
                <div className="flex items-center gap-3.5">
                  <img
                    src={selectedCity.avatarImage}
                    alt={selectedCity.name}
                    className="w-13 h-13 rounded-xl object-cover border border-[#BD963D] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D3F] block">
                      Selected Destination • {selectedCity.state}
                    </span>
                    <p className="text-[17px] font-bold text-[#18221D] truncate">
                      {selectedCity.name}{" "}
                      <span className="font-normal text-xs text-[#5C564B]">
                        — {selectedCity.tagline}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="mt-3.5 pt-3 border-t border-[#EFE7D8] flex items-center justify-between gap-2">
                  <a
                    href="#city-showcase"
                    className="text-xs font-semibold text-[#5C564B] hover:text-[#18221D]"
                  >
                    Preview Below ↓
                  </a>
                  <Link
                    href={`/destinations/${selectedCity.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#12391D] hover:bg-[#194735] text-white text-xs font-semibold transition-colors"
                  >
                    <span>Explore {selectedCity.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column Globe Stage (Cols 6-12) */}
            <div className="lg:col-span-7 relative w-full h-[350px] sm:h-[440px] lg:h-[520px] overflow-hidden select-none">
              <img
                src="/images/globe-map-india.jpg"
                alt="Discover India Map Globe"
                className="w-full h-full object-cover object-[72%_center]"
              />
              {/* Seamless Cream Fade on Left & Bottom */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#FBF9F2] via-[#FBF9F2]/75 to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FBF9F2] via-[#FBF9F2]/60 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Bottom 8-City Circular Avatar Carousel Bar */}
          <div className="relative z-30 mx-4 sm:mx-8 mb-6 px-3 sm:px-6 py-4 rounded-2xl bg-[#FBF9F2]/95 backdrop-blur-md border border-[#E5DEC9] shadow-[0_8px_30px_rgba(24,34,29,0.06)] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleCycleLeft}
              aria-label="Previous city"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-[#F2E6D0] border border-[#E2D6C3] flex items-center justify-center text-[#3A352E] shrink-0 transition-colors cursor-pointer shadow-2xs"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-start sm:justify-around gap-4 sm:gap-6 overflow-x-auto no-scrollbar py-1 px-2 w-full">
              {filteredCarouselCities.map((city) => {
                const isSelected = city.id === selectedCityId;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => onSelectCity(city.id)}
                    className="group flex flex-col items-center gap-1.5 shrink-0 focus:outline-none cursor-pointer"
                  >
                    <div
                      className={`w-13 h-13 sm:w-16 sm:h-16 rounded-full p-0.5 transition-all duration-300 ${
                        isSelected
                          ? "bg-gradient-to-tr from-[#BD963D] to-[#E6C79C] scale-105 sm:scale-110 shadow-md ring-2 ring-[#12391D]"
                          : "bg-[#D9C8AE] group-hover:bg-[#BD963D] group-hover:scale-105"
                      }`}
                    >
                      <img
                        src={city.avatarImage}
                        alt={city.name}
                        className="w-full h-full rounded-full object-cover border-2 border-[#FBF9F2]"
                      />
                    </div>
                    <span
                      className={`text-xs sm:text-[13px] transition-colors ${
                        isSelected
                          ? "font-bold text-[#12391D]"
                          : "font-medium text-[#3A352E] group-hover:text-[#BD963D]"
                      }`}
                    >
                      {city.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCycleRight}
              aria-label="Next city"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-[#F2E6D0] border border-[#E2D6C3] flex items-center justify-center text-[#3A352E] shrink-0 transition-colors cursor-pointer shadow-2xs"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
