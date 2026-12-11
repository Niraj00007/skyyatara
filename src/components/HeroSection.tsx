"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Star } from "lucide-react";
import { CategoryIcon } from "./HeritageIcons";
import {
  HERO_CATEGORIES,
  HERO_STATS,
  CITIES_DATA,
  getAllMonuments,
  getAllExperiences,
} from "@/data/travelData";
import { SEED_DESTINATIONS, SEED_PACKAGES } from "@/services/mock/seedData";
import { getHomePageData, DEFAULT_HOMEPAGE_DATA, HomePageData } from "@/services/api/home-page";
import { useTravel } from "@/context/TravelContext";

export default function HeroSection() {
  const router = useRouter();
  const { updateDraftBooking } = useTravel();
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [homeData, setHomeData] = useState<HomePageData>(DEFAULT_HOMEPAGE_DATA);

  useEffect(() => {
    let isMounted = true;
    getHomePageData().then((data) => {
      if (isMounted) setHomeData(data);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const allMonuments = getAllMonuments();
  const allExperiences = getAllExperiences();

  const allFeaturedDests = SEED_DESTINATIONS;
  const allFeaturedPackages = SEED_PACKAGES;

  const filteredDests = searchQuery.trim()
    ? allFeaturedDests.filter(
        (d) =>
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.state.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const filteredPkgs = searchQuery.trim()
    ? allFeaturedPackages.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.destinationName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const filteredAttractions = searchQuery.trim()
    ? allMonuments.filter(
        (a) =>
          a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.location.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const filteredExperiences = searchQuery.trim()
    ? allExperiences.filter(
        (e) =>
          e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.cityName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredPkgs.length > 0) {
      router.push(`/destinations/${filteredPkgs[0].destinationSlug}`);
      setShowDropdown(false);
    } else if (filteredDests.length > 0) {
      router.push(`/destinations/${filteredDests[0].slug}`);
      setShowDropdown(false);
    } else if (filteredAttractions.length > 0) {
      router.push(`/monuments/${filteredAttractions[0].id}`);
      setShowDropdown(false);
    } else if (filteredExperiences.length > 0) {
      updateDraftBooking({ experienceId: filteredExperiences[0].id });
      router.push(`/booking?experience=${filteredExperiences[0].id}`);
      setShowDropdown(false);
    } else {
      router.push("/destinations/goa");
      setShowDropdown(false);
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#FBF9F2] pt-4 pb-8 sm:py-8">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="relative rounded-[28px] sm:rounded-[32px] bg-[#FBF9F2] border border-[#E6DEC8] shadow-[0_20px_60px_-20px_rgba(24,34,29,0.08)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Column Content (Cols 1-7) */}
            <div className="lg:col-span-7 relative z-20 px-5 sm:px-10 lg:pl-14 lg:pr-6 pt-8 pb-8 lg:py-12 order-2 lg:order-1">
              {/* Hero Serif Display Title */}
              <h1 className="font-serif-display text-[34px] sm:text-[48px] xl:text-[56px] leading-[1.08] font-normal tracking-[-0.01em] text-[#18221D] uppercase">
                {homeData.heroTitle.includes("EXPERIENCE") ? (
                  <>
                    {homeData.heroTitle.split("EXPERIENCE")[0].trim().split("\n").map((part, i) => (
                      <React.Fragment key={i}>
                        {part}
                        <br />
                      </React.Fragment>
                    ))}
                    EXPERIENCE{" "}
                    <span className="text-[#BD963D] font-medium">
                      {homeData.heroTitle.split("EXPERIENCE")[1]?.trim() || "INDIA."}
                    </span>
                  </>
                ) : (
                  homeData.heroTitle
                )}
              </h1>

              {/* Subtitle */}
              <p className="mt-4 text-[15px] sm:text-[17px] leading-[1.6] text-[#4A453D] max-w-[490px]">
                {homeData.heroSubtitle}
              </p>

              {/* Search Bar Pill with Instant Autocomplete */}
              <div className="relative mt-6 sm:mt-7 max-w-[510px]">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center bg-white rounded-full p-1.5 pl-4 sm:pl-5 border border-[#E5DEC9] shadow-[0_8px_28px_-6px_rgba(24,34,29,0.08)] focus-within:border-[#BD963D] focus-within:ring-2 focus-within:ring-[#BD963D]/20 transition-all"
                >
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#6E6659] shrink-0 mr-2.5 sm:mr-3" />
                  <input
                    type="text"
                    value={searchQuery}
                    onFocus={() => setShowDropdown(true)}
                    onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowDropdown(true);
                    }}
                    placeholder="Search a city, monument or experience..."
                    className="w-full bg-transparent text-[14px] sm:text-[15px] text-[#18221D] placeholder:text-[#8E8577] focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    aria-label="Search"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#BD963D] hover:bg-[#B27E35] text-white flex items-center justify-center shrink-0 transition-transform active:scale-95 cursor-pointer shadow-sm ml-2"
                  >
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </form>

                {/* Live Search Suggestions Dropdown */}
                {showDropdown && searchQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 mt-2 bg-[#FFFDF9] rounded-2xl border border-[#E5DEC9] shadow-2xl p-3 z-40 max-h-72 overflow-y-auto">
                    {filteredPkgs.length === 0 &&
                    filteredDests.length === 0 &&
                    filteredAttractions.length === 0 &&
                    filteredExperiences.length === 0 ? (
                      <div className="py-3 px-4 text-sm text-[#6E6659]">
                        No exact match for &ldquo;{searchQuery}&rdquo;. Press Enter to explore{" "}
                        <span className="font-semibold text-[#12391D]">Goa</span>.
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {filteredPkgs.map((pkg) => (
                          <button
                            key={pkg.id}
                            type="button"
                            onMouseDown={() =>
                              router.push(`/destinations/${pkg.destinationSlug}`)
                            }
                            className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F4ECE0] text-left transition-colors cursor-pointer"
                          >
                            <div>
                              <p className="text-sm font-semibold text-[#18221D]">
                                {pkg.name} ({pkg.destinationName})
                              </p>
                              <p className="text-xs text-[#6E6659]">
                                Package • {pkg.duration} {pkg.priceFormatted ? `• ${pkg.priceFormatted}` : ""}
                              </p>
                            </div>
                            <span className="text-xs font-medium text-[#BD963D]">
                              View →
                            </span>
                          </button>
                        ))}
                        {filteredDests.map((dest) => (
                          <button
                            key={dest.id}
                            type="button"
                            onMouseDown={() =>
                              router.push(`/destinations/${dest.slug}`)
                            }
                            className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F4ECE0] text-left transition-colors cursor-pointer"
                          >
                            <div>
                              <p className="text-sm font-semibold text-[#18221D]">
                                {dest.name}
                              </p>
                              <p className="text-xs text-[#6E6659]">
                                Destination • {dest.tagline}
                              </p>
                            </div>
                            <span className="text-xs font-medium text-[#BD963D]">
                              Explore →
                            </span>
                          </button>
                        ))}
                        {filteredAttractions.map((attr) => (
                          <button
                            key={attr.id}
                            type="button"
                            onMouseDown={() =>
                              router.push(`/monuments/${attr.id}`)
                            }
                            className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F4ECE0] text-left transition-colors cursor-pointer"
                          >
                            <div>
                              <p className="text-sm font-semibold text-[#18221D]">
                                {attr.name}
                              </p>
                              <p className="text-xs text-[#6E6659]">
                                Monument • {attr.location}
                              </p>
                            </div>
                            <span className="text-xs font-medium text-[#BD963D]">
                              Inspect →
                            </span>
                          </button>
                        ))}
                        {filteredExperiences.map((exp) => (
                          <button
                            key={exp.id}
                            type="button"
                            onMouseDown={() => {
                              updateDraftBooking({ experienceId: exp.id });
                              router.push(`/booking?experience=${exp.id}`);
                            }}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F4ECE0] text-left transition-colors cursor-pointer"
                          >
                            <div>
                              <p className="text-sm font-semibold text-[#18221D]">
                                {exp.title}
                              </p>
                              <p className="text-xs text-[#6E6659]">
                                {exp.cityName} • {exp.formattedPrice}
                              </p>
                            </div>
                            <span className="text-xs font-medium text-[#BD963D]">
                              Book →
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 6 Circular Category Quick-Filter Buttons */}
              <div className="mt-7 sm:mt-8 grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 max-w-[530px]">
                {HERO_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      router.push(`/experiences?category=${cat.filterTag}`)
                    }
                    className="group flex flex-col items-center gap-1.5 sm:gap-2 focus:outline-none cursor-pointer"
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F2E6D0] group-hover:bg-[#BD963D] text-[#94682A] group-hover:text-white border border-[#E2CFAF] flex items-center justify-center transition-all duration-300 shadow-xs group-hover:-translate-y-1">
                      <CategoryIcon id={cat.id} className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className="text-[12px] sm:text-[13px] font-medium text-[#3A352E] group-hover:text-[#12391D] transition-colors">
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Bottom 4 Stats Row with Vertical Dividers */}
              <div className="mt-8 sm:mt-10 pt-6 border-t border-[#E5DEC9] grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-[580px]">
                {HERO_STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`flex flex-col ${
                      idx !== 0
                        ? "sm:border-l sm:border-[#DFD5C3] sm:pl-5"
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-1 font-serif-display text-[24px] sm:text-[28px] font-semibold text-[#18221D] leading-tight">
                      <span>{stat.value}</span>
                      {stat.isStar && (
                        <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#BD963D] fill-[#BD963D] inline-block -mt-0.5" />
                      )}
                    </div>
                    <span className="text-[12px] sm:text-[13px] text-[#5C564B] mt-0.5">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column Globe & Taj Mahal Visual (Cols 8-12) */}
            <div className="lg:col-span-5 relative w-full h-[300px] sm:h-[400px] lg:h-[600px] order-1 lg:order-2 overflow-hidden">
              <img
                src={homeData.heroImage}
                alt="SkyYatraa Travel - Discover India"
                className="w-full h-full object-cover object-[78%_center] select-none"
              />
              {/* Seamless Cream Blending Gradients */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#FBF9F2] via-[#FBF9F2]/70 to-transparent pointer-events-none" />
              <div className="lg:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FBF9F2] to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
