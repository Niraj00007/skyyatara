"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Play, MapPin } from "lucide-react";
import { CityData } from "@/data/travelData";
import { useTravel } from "@/context/TravelContext";

interface CityIntroSectionProps {
  city: CityData;
}

export default function CityIntroSection({ city }: CityIntroSectionProps) {
  const router = useRouter();
  const { openVideoModal } = useTravel();
  const [selectedBg, setSelectedBg] = useState<{ cityId: string; image: string | null }>({
    cityId: city.id,
    image: null,
  });

  const displayImage =
    selectedBg.cityId === city.id && selectedBg.image
      ? selectedBg.image
      : city.heroImage;

  const thumbnails = city.introThumbnails;

  const handleThumbClick = (thumbId: string) => {
    const isMonument = city.attractions.some((a) => a.id === thumbId);
    if (isMonument) {
      router.push(`/monuments/${thumbId}`);
    } else {
      const el = document.getElementById("city-attractions");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="city-showcase"
      className="relative w-full py-6 sm:py-10 bg-[#FBF9F2]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="relative rounded-[28px] sm:rounded-[32px] overflow-hidden border border-[#D8C7AE] shadow-[0_24px_64px_-16px_rgba(24,34,29,0.22)] min-h-[500px] sm:min-h-[580px] lg:min-h-[620px] flex flex-col justify-between lg:flex-row lg:items-center">
          {/* Full-bleed Hero Image */}
          <div className="absolute inset-0 z-0">
            <img
              src={displayImage}
              alt={`${city.name} - ${city.tagline}`}
              className="w-full h-full object-cover object-center transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A1109]/92 via-[#24160B]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1109]/80 via-transparent to-[#1A1109]/25" />
          </div>

          {/* Left Overlay Content */}
          <div className="relative z-10 w-full lg:w-[58%] p-6 sm:p-12 lg:pl-16 lg:pr-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-[#E5B869]/40 text-[#F3D299] text-xs font-medium tracking-wider uppercase mb-5">
              <MapPin className="w-3.5 h-3.5 text-[#E5B869]" />
              {city.state} • {city.region}
            </div>

            <p className="font-serif-display text-[20px] sm:text-[26px] text-[#E5B869] tracking-wide">
              Welcome to
            </p>

            <h2 className="font-serif-display text-[48px] sm:text-[68px] lg:text-[74px] leading-[1.02] font-normal text-[#FFFDF9] mt-1 drop-shadow-sm">
              {city.name}
            </h2>

            <p className="font-serif-display text-[19px] sm:text-[24px] text-[#E5B869] mt-2">
              {city.tagline}
            </p>

            <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] leading-[1.65] text-[#F5ECE0]/90 max-w-[440px]">
              {city.description}
            </p>

            {/* Watch City Film Button */}
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  openVideoModal(
                    `Welcome to ${city.name} — ${city.tagline}`,
                    city.description,
                    city.heroImage
                  )
                }
                className="group inline-flex items-center gap-3.5 text-left focus:outline-none cursor-pointer"
              >
                <span className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#FFFDF9] group-hover:bg-[#E5B869] text-[#18221D] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105 shrink-0">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </span>
                <div>
                  <span className="block text-[15px] font-semibold text-[#FFFDF9] group-hover:text-[#E5B869] transition-colors">
                    Watch City Film
                  </span>
                  <span className="block text-xs text-[#E2D5C1]/80">
                    ({city.videoDuration})
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Right Vertical Floating Strip of Attraction Thumbnails */}
          <div className="relative z-10 w-full lg:w-auto p-5 sm:px-10 lg:pr-10 lg:py-8 flex lg:flex-col items-center justify-start lg:justify-end gap-3 overflow-x-auto no-scrollbar">
            {thumbnails.map((thumb) => {
              const isSelected = displayImage === thumb.image;
              return (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => handleThumbClick(thumb.id)}
                  onMouseEnter={() =>
                    setSelectedBg({ cityId: city.id, image: thumb.image })
                  }
                  onMouseLeave={() =>
                    setSelectedBg({ cityId: city.id, image: null })
                  }
                  className={`group flex items-center bg-[#FBF9F2]/95 hover:bg-white backdrop-blur-md p-1.5 pr-4 rounded-2xl border transition-all duration-300 shadow-lg shrink-0 w-[185px] sm:w-[210px] text-left cursor-pointer ${
                    isSelected
                      ? "border-[#BD963D] ring-2 ring-[#BD963D]/50 lg:-translate-x-1"
                      : "border-white/70 lg:hover:-translate-x-1"
                  }`}
                >
                  <img
                    src={thumb.image}
                    alt={thumb.title}
                    className="w-14 h-11 sm:w-16 sm:h-12 rounded-xl object-cover shrink-0 border border-[#E5DEC9]"
                  />
                  <span className="ml-3 text-[12px] sm:text-[13px] font-semibold text-[#18221D] group-hover:text-[#BD963D] transition-colors leading-snug">
                    {thumb.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
