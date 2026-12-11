"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Map, LayoutGrid } from "lucide-react";
import { CityData } from "@/data/travelData";

interface AttractionsSectionProps {
  city: CityData;
  onSelectMonument?: (monumentId: string) => void;
}

export default function AttractionsSection({
  city,
  onSelectMonument,
}: AttractionsSectionProps) {
  const [showMapView, setShowMapView] = useState(false);

  const attractions = city.attractions;

  return (
    <section
      id="city-attractions"
      className="relative w-full py-6 sm:py-10 bg-[#FBF9F2]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="rounded-[28px] sm:rounded-[32px] bg-[#FBF9F2] border border-[#E6DEC8] shadow-[0_20px_60px_-20px_rgba(24,34,29,0.08)] p-5 sm:p-10 lg:p-12">
          {/* Top Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F] block mb-1.5">
                Places to visit
              </span>
              <h2 className="font-serif-display text-[30px] sm:text-[40px] text-[#18221D] leading-tight">
                Top Attractions in {city.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowMapView((prev) => !prev)}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFDF9] hover:bg-[#12391D] text-[#18221D] hover:text-white border border-[#DCD0BC] text-sm font-medium shadow-2xs transition-all cursor-pointer"
            >
              {showMapView ? (
                <>
                  <LayoutGrid className="w-4 h-4 text-[#BD963D]" />
                  <span>View Cards</span>
                </>
              ) : (
                <>
                  <Map className="w-4 h-4 text-[#BD963D]" />
                  <span>View Map</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Heritage Map View */}
          {showMapView && (
            <div className="mb-8 relative rounded-2xl overflow-hidden border border-[#DFD2BC] bg-[#F3EAD8] h-[340px] sm:h-[420px] shadow-inner">
              <svg
                className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
                viewBox="0 0 800 400"
                fill="none"
              >
                <path
                  d="M0 80 Q200 120 400 70 T800 110 M0 200 Q260 150 500 220 T800 190 M0 320 Q300 280 550 330 T800 290"
                  stroke="#BD963D"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle cx="400" cy="200" r="140" stroke="#B69665" strokeWidth="1" />
                <circle cx="400" cy="200" r="240" stroke="#B69665" strokeWidth="0.8" />
              </svg>

              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#E5DEC9] shadow-xs max-w-[280px] sm:max-w-none">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F]">
                  Interactive Heritage Map • {city.name}
                </p>
                <p className="text-[11px] sm:text-xs text-[#5C564B]">
                  Select any monument pin to open its full architectural guide
                </p>
              </div>

              {attractions.map((item) => (
                <Link
                  key={item.id}
                  href={`/monuments/${item.id}`}
                  onClick={() => onSelectMonument?.(item.id)}
                  style={{
                    left: `${item.coordinates.x}%`,
                    top: `${item.coordinates.y}%`,
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 bg-white/95 hover:bg-[#12391D] text-[#18221D] hover:text-white p-1.5 pr-3 rounded-full border border-[#BD963D] shadow-md transition-all hover:scale-105 z-20"
                >
                  <img
                    src={item.heroImage}
                    alt={item.name}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-[#BD963D] shrink-0"
                  />
                  <div className="text-left">
                    <p className="text-[11px] sm:text-xs font-bold leading-none flex items-center gap-1 whitespace-nowrap">
                      <MapPin className="w-3 h-3 text-[#BD963D] shrink-0" />
                      {item.name}
                    </p>
                    <p className="text-[10px] opacity-75 mt-0.5 hidden sm:block">
                      Open Monument Page →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Grid of Attraction Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {attractions.map((item) => {

              return (
                <div
                  key={item.id}
                  className="group relative rounded-2xl bg-[#FFFDF9] border border-[#E6DEC8] hover:border-[#BD963D] shadow-[0_8px_24px_-8px_rgba(24,34,29,0.07)] hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between hover:-translate-y-1"
                >
                  {/* Top Image */}
                  <div className="relative h-56 sm:h-64 xl:h-72 w-full overflow-hidden bg-[#EFE6D5]">
                    <Link
                      href={`/monuments/${item.id}`}
                      onClick={() => onSelectMonument?.(item.id)}
                      className="block w-full h-full"
                    >
                      <img
                        src={item.heroImage}
                        alt={item.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                    </Link>
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/25 to-transparent pointer-events-none" />

                    
                  </div>

                  {/* Card Footer */}
                  <Link
                    href={`/monuments/${item.id}`}
                    onClick={() => onSelectMonument?.(item.id)}
                    className="p-5 flex items-center justify-between gap-3 bg-[#FFFDF9]"
                  >
                    <div className="min-w-0">
                      <p className="mb-1 text-xs font-semibold tracking-wide text-[#81652e]">{item.location}</p>
                      <h3 className="font-serif-display text-[24px] sm:text-[29px] font-semibold text-[#18221D] group-hover:text-[#12391D] leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#554f45] mt-2">
                        {item.shortDesc}
                      </p>
                    </div>

                    <span
                      className="w-9 h-9 rounded-full bg-[#EFE2C8] group-hover:bg-[#BD963D] text-[#8C6226] group-hover:text-white flex items-center justify-center shrink-0 transition-colors"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
