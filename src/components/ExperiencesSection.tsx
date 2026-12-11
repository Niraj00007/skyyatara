"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, Star, ArrowRight } from "lucide-react";
import { CityData } from "@/data/travelData";
import { useTravel } from "@/context/TravelContext";

interface ExperiencesSectionProps {
  city: CityData;
}

const FILTER_CATEGORIES = [
  "All",
  "Heritage",
  "Culture",
  "Food",
  "Adventure",
  "Photography",
];

export default function ExperiencesSection({ city }: ExperiencesSectionProps) {
  const router = useRouter();
  const { updateDraftBooking } = useTravel();
  const [activeFilter, setActiveFilter] = useState("All");

  const allExperiences = city.experiences;

  const filteredByCat =
    activeFilter === "All"
      ? allExperiences.filter((e) => e.featuredOnAll !== false)
      : allExperiences.filter(
          (e) => e.category.toLowerCase() === activeFilter.toLowerCase()
        );

  const displayedExperiences =
    filteredByCat.length > 0 ? filteredByCat : allExperiences;

  const handleBookExperience = (expId: string) => {
    updateDraftBooking({ experienceId: expId });
    router.push(`/booking?experience=${expId}`);
  };

  return (
    <section
      id="city-experiences"
      className="relative w-full py-6 sm:py-10 bg-[#FBF9F2]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="rounded-[28px] sm:rounded-[32px] bg-[#FBF9F2] border border-[#E6DEC8] shadow-[0_20px_60px_-20px_rgba(24,34,29,0.08)] p-5 sm:p-10 lg:p-12">
          {/* Section Header */}
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F] block mb-1.5">
              Feel the Real India
            </span>
            <h2 className="font-serif-display text-[30px] sm:text-[40px] text-[#18221D] leading-tight">
              Curated Experiences in {city.name}
            </h2>
          </div>

          {/* Filter Pills Bar */}
          <div className="mt-5 sm:mt-6 flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-2">
            {FILTER_CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-all shrink-0 cursor-pointer ${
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

          {/* Experience Cards Grid */}
          <div className="mt-7 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {displayedExperiences.map((exp) => {

              return (
                <div
                  key={exp.id}
                  onClick={() => handleBookExperience(exp.id)}
                  className="group rounded-[24px] bg-[#FFFDF9] border border-[#E6DEC8] hover:border-[#BD963D] shadow-[0_10px_30px_-10px_rgba(24,34,29,0.08)] hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer hover:-translate-y-1"
                >
                  {/* Top Experience Image */}
                  <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-[#EFE6D5]">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />

                    {/* Category Badge */}
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#18221D]/75 backdrop-blur-md text-[#FBF9F2] text-[11px] font-medium">
                      {exp.category}
                    </span>

                    
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif-display text-[21px] sm:text-[22px] font-semibold text-[#18221D] group-hover:text-[#12391D] leading-snug">
                        {exp.title}
                      </h3>
                      <p className="text-[13px] text-[#6E6659] mt-1">
                        {exp.subtitle}
                      </p>

                      <div className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] text-[#4A453D]">
                        <Clock className="w-4 h-4 text-[#94682A]" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    {/* Price, Rating & Circular Gold Arrow Button */}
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
                          handleBookExperience(exp.id);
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
    </section>
  );
}
