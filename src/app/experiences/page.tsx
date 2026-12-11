"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Clock, Star, ArrowRight, Compass, MapPin } from "lucide-react";
import {
  getAllExperiences,
  GLOBE_CITY_ORDER,
  CITIES_DATA,
} from "@/data/travelData";
import { useTravel } from "@/context/TravelContext";

const CATEGORIES = [
  "All",
  "Heritage",
  "Culture",
  "Food",
  "Adventure",
  "Photography",
];

function ExperiencesCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { updateDraftBooking } = useTravel();

  const categoryParam = searchParams.get("category");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedCity, setSelectedCity] = useState<string>("all");

  const effectiveCategory =
    categoryParam && CATEGORIES.includes(categoryParam)
      ? categoryParam
      : selectedCategory;

  const allExperiences = getAllExperiences();

  const filtered = allExperiences.filter((exp) => {
    const matchCat =
      effectiveCategory === "All" ||
      exp.category.toLowerCase() === effectiveCategory.toLowerCase();
    const matchCity =
      selectedCity === "all" || exp.cityId === selectedCity;
    return matchCat && matchCity;
  });

  const handleBook = (expId: string) => {
    updateDraftBooking({ experienceId: expId });
    router.push(`/booking?experience=${expId}`);
  };

  return (
    <main className="flex-1 bg-[#FBF9F2] py-8 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="rounded-[28px] sm:rounded-[32px] bg-[#FBF9F2] border border-[#E6DEC8] shadow-[0_20px_60px_-20px_rgba(24,34,29,0.08)] p-5 sm:p-10 lg:p-12">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#EFE7D8]">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8C6D3F] mb-2">
                <Compass className="w-3.5 h-3.5 text-[#BD963D]" />
                Feel the Real India
              </span>
              <h1 className="font-serif-display text-[32px] sm:text-[44px] text-[#18221D] leading-tight">
                Curated Experiences Across India
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#5C564B] max-w-2xl">
                Handpicked private tours, royal palace walks, culinary safaris, and ethical wildlife sanctuaries led by certified local historians.
              </p>
            </div>

            {/* Destination City Filter Dropdown */}
            <div className="flex items-center gap-2 self-start lg:self-auto">
              <MapPin className="w-4 h-4 text-[#BD963D]" />
              <span className="text-xs font-semibold text-[#5C564B]">
                Destination:
              </span>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-4 py-2 rounded-full bg-white border border-[#DCD0BC] text-xs sm:text-sm font-semibold text-[#18221D] focus:outline-none focus:border-[#BD963D] cursor-pointer"
              >
                <option value="all">All 8 Cities</option>
                {GLOBE_CITY_ORDER.map((id) => (
                  <option key={id} value={id}>
                    {CITIES_DATA[id].name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-6 flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-2">
            {CATEGORIES.map((cat) => {
              const isActive = effectiveCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-[#12391D] text-[#FBF9F2] shadow-sm"
                      : "bg-[#F3ECE0] hover:bg-[#E7DDD0] text-[#3A352E] border border-[#E2D6C3]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Grid of Experience Cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filtered.map((exp) => {
              return (
                <div
                  key={exp.id}
                  onClick={() => handleBook(exp.id)}
                  className="group rounded-[24px] bg-[#FFFDF9] border border-[#E6DEC8] hover:border-[#BD963D] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer hover:-translate-y-1"
                >
                  <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-[#EFE6D5]">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                      <span className="px-3 py-1 rounded-full bg-[#12391D]/90 backdrop-blur-md text-white text-[11px] font-semibold">
                        {exp.cityName}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#E5B869] text-[11px] font-medium">
                        {exp.category}
                      </span>
                    </div>

                    
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="font-serif-display text-[21px] sm:text-[22px] font-semibold text-[#18221D] group-hover:text-[#12391D] leading-snug">
                        {exp.title}
                      </h2>
                      <p className="text-[13px] text-[#6E6659] mt-1">
                        {exp.subtitle}
                      </p>

                      <div className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] text-[#4A453D]">
                        <Clock className="w-4 h-4 text-[#94682A]" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#EFE7D8] flex items-end justify-between">
                      <div>
                        <p className="font-serif-display text-[24px] sm:text-[26px] font-bold text-[#18221D] leading-none">
                          {exp.formattedPrice}
                        </p>
                        <div className="mt-2 flex items-center gap-1 text-[13px] text-[#5C564B]">
                          <Star className="w-4 h-4 text-[#BD963D] fill-[#BD963D]" />
                          <span className="font-semibold text-[#18221D]">
                            {exp.rating}
                          </span>
                          <span>({exp.reviews})</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBook(exp.id);
                        }}
                        aria-label={`Book ${exp.title}`}
                        className="w-11 h-11 rounded-full bg-[#BD963D] group-hover:bg-[#12391D] text-white flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-105 cursor-pointer"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ExperiencesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FBF9F2]" />}>
      <ExperiencesCatalogContent />
    </Suspense>
  );
}
