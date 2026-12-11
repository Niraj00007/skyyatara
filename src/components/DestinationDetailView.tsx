"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  MessageSquare,
  Compass,
  ArrowRight,
  PlusCircle,
  HelpCircle,
} from "lucide-react";
import { Destination, SightseeingPlace, OptionalActivity } from "@/types/destination";
import { TravelPackage } from "@/types/package";
import { useTravel } from "@/context/TravelContext";

interface DestinationDetailViewProps {
  destination: Destination;
  packages: TravelPackage[];
  allDestinations: Destination[];
}

export default function DestinationDetailView({
  destination,
  packages,
  allDestinations,
}: DestinationDetailViewProps) {
  const { openEnquiryModal } = useTravel();

  // Sightseeing filter by sub-region (e.g. "All", "North Goa", "South Goa")
  const subRegions = Array.from(
    new Set(
      destination.sightseeingPlaces
        .map((p) => p.region)
        .filter((r): r is string => Boolean(r))
    )
  );

  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedItineraryDay, setSelectedItineraryDay] = useState<number>(1);

  const filteredSightseeing =
    activeFilter === "All"
      ? destination.sightseeingPlaces
      : destination.sightseeingPlaces.filter((p) => p.region === activeFilter);

  // Primary package
  const primaryPackage = packages.find(pkg => pkg.itinerary?.length) || packages[0];

  return (
    <div className="bg-[#FBF9F2] min-h-screen text-[#18221D]">
      {/* 1. Breadcrumbs & Quick Destination Switcher */}
      <div className="border-b border-[#E6DEC8] bg-[#FBF9F2]/80 backdrop-blur-xs sticky top-20 z-30">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-[#6E6659]">
            <Link href="/" className="hover:text-[#12391D] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href="/destinations"
              className="hover:text-[#12391D] transition-colors"
            >
              Destinations
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-[#18221D]">
              {destination.name}
            </span>
          </nav>

          {/* Quick switcher tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {allDestinations.map((d) => {
              const isCurrent = d.slug === destination.slug;
              return (
                <Link
                  key={d.id}
                  href={`/destinations/${d.slug}`}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all shrink-0 ${
                    isCurrent
                      ? "bg-[#12391D] text-white shadow-xs"
                      : "bg-[#EFE7D8] hover:bg-[#E2D5C1] text-[#3A352E]"
                  }`}
                >
                  {d.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Destination Hero Section */}
      <section className="relative w-full py-6 sm:py-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden border border-[#D8C7AE] shadow-2xl min-h-[520px] sm:min-h-[580px] flex items-end">
            {/* Background Image */}
            <img
              src={destination.heroImage}
              alt={destination.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1812]/95 via-[#0A1812]/55 to-black/20" />

            {/* Hero Overlay Content */}
            <div className="relative z-10 p-6 sm:p-12 lg:p-16 w-full text-white">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-[#E5B869]/40 text-[#F3D299] text-xs font-semibold uppercase tracking-wider mb-4">
                <MapPin className="w-3.5 h-3.5 text-[#E5B869]" />
                {destination.state} • {destination.region}
              </div>

              <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
                {destination.name}
              </h1>

              <p className="mt-3 text-lg sm:text-xl text-[#E5DEC9] font-medium max-w-2xl">
                {destination.tagline}
              </p>

              <p className="mt-3 text-sm sm:text-base text-[#FBF9F2]/85 max-w-3xl leading-relaxed">
                {destination.aboutText || destination.description}
              </p>

              {/* Quick Info Badges & Primary Enquiry CTA */}
              <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#E5DEC9]">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#E5B869]" />
                    <span>
                      Best Time: <strong>{destination.bestTimeToVisit}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#E5B869]" />
                    <span>
                      Duration: <strong>{destination.idealDuration}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        destination: destination.name,
                        package: primaryPackage?.name || `${destination.name} Package`,
                        duration: primaryPackage?.duration || destination.idealDuration,
                      })
                    }
                    className="px-6 py-3 rounded-full bg-[#BD963D] hover:bg-[#B27E35] active:scale-95 text-white text-sm font-semibold flex items-center gap-2 shadow-lg transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Enquire for {destination.name}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Available Packages Section */}
      <section id="packages" className="py-10 sm:py-14 max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8C6D3F] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#BD963D]" />
            Curated Package Options
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#18221D]">
            Available Tour Packages for {destination.name}
          </h2>
          <p className="mt-2 text-sm text-[#6E6659]">
            Select from our standard itineraries or connect with our advisors for customized adjustments.
          </p>
        </div>

        {packages.length === 0 ? (
          <div className="p-8 rounded-3xl bg-[#FFFDF9] border border-[#E6DEC8] text-center">
            <p className="text-base text-[#6E6659]">
              Packages for this destination are currently being updated in the CMS.
            </p>
            <button
              type="button"
              onClick={() => openEnquiryModal({ destination: destination.name })}
              className="mt-4 px-6 py-2.5 rounded-full bg-[#12391D] text-white text-sm font-semibold"
            >
              Enquire Custom Package via WhatsApp
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-3xl bg-[#FFFDF9] border border-[#E6DEC8] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div className="relative h-60 w-full overflow-hidden bg-[#EFE7D8]">
                  <img
                    src={pkg.heroImage}
                    alt={pkg.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#FBF9F2] text-xs font-semibold border border-white/20">
                      {pkg.packageType}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#12391D] text-[#E5B869] text-xs font-bold">
                      {pkg.duration}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <h3 className="font-serif-display text-2xl font-bold">
                      {pkg.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    {/* Price display */}
                    <div className="flex items-baseline justify-between gap-2 border-b border-[#EFE7D8] pb-3">
                      <div>
                        <span className="text-xs uppercase font-semibold text-[#8C6D3F] block">
                          Package Pricing
                        </span>
                        {pkg.isPriceOnRequest || !pkg.price ? (
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-[#12391D]">
                              Price on Request
                            </span>
                            <span className="text-xs text-[#6E6659]">
                              (Published via CMS)
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-3xl font-bold text-[#12391D]">
                              {pkg.priceFormatted}
                            </span>
                            {pkg.pricingBasis && (
                              <span className="text-xs text-[#6E6659] font-semibold uppercase">
                                / {pkg.pricingBasis}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="text-right">
                        <span className="text-xs text-[#6E6659] block">Duration</span>
                        <span className="text-sm font-bold text-[#18221D]">
                          {pkg.duration}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-[#4A453D] leading-relaxed">
                      {pkg.fullDescription || pkg.shortDescription}
                    </p>

                    {/* Standard Inclusions */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F] mb-2.5">
                        Package Inclusions:
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4A453D]">
                        {pkg.inclusions.map((inc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#12391D] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Exclusions Notice */}
                    {pkg.exclusions && pkg.exclusions.length > 0 && (
                      <div className="pt-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F] mb-1.5">
                          Important Exclusions:
                        </h4>
                        <ul className="space-y-1 text-xs text-[#6E6659]">
                          {pkg.exclusions.map((exc, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-[#BD963D] font-bold">•</span>
                              <span>{exc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <Link href={`/packages/${pkg.slug}`} className="my-3 font-semibold text-[#12391D] underline">Full package guide →</Link>
                  <div className="pt-4 border-t border-[#EFE7D8]">
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiryModal({
                          destination: destination.name,
                          package: pkg.name,
                          duration: pkg.duration,
                        })
                      }
                      className="w-full py-3.5 px-6 rounded-2xl bg-[#12391D] hover:bg-[#184332] active:scale-[0.99] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-[#E5B869]" />
                      <span>Enquire for {pkg.name}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Sightseeing Locations Section */}
      <section className="py-12 bg-[#F5EFE6] border-y border-[#E6DEC8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8C6D3F] mb-2">
                <Compass className="w-3.5 h-3.5 text-[#BD963D]" />
                Key Sightseeing &amp; Attractions
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl text-[#18221D]">
                Sightseeing Locations in {destination.name}
              </h2>
            </div>

            {/* Filter Pills if multiple sub-regions (e.g. North Goa vs South Goa) */}
            {subRegions.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  onClick={() => setActiveFilter("All")}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                    activeFilter === "All"
                      ? "bg-[#12391D] text-white shadow-xs"
                      : "bg-[#EAE1D1] hover:bg-[#DDD2C0] text-[#3A352E]"
                  }`}
                >
                  All ({destination.sightseeingPlaces.length})
                </button>
                {subRegions.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setActiveFilter(region)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                      activeFilter === region
                        ? "bg-[#12391D] text-white shadow-xs"
                        : "bg-[#EAE1D1] hover:bg-[#DDD2C0] text-[#3A352E]"
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sightseeing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSightseeing.map((place) => (
              <div
                key={place.id}
                className="group rounded-2xl bg-[#FFFDF9] border border-[#E6DEC8] hover:border-[#BD963D] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {place.image ? <div className="relative h-48 w-full overflow-hidden bg-[#EAE1D1]">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  {place.region && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#FBF9F2] text-[11px] font-semibold">
                      {place.region}
                    </span>
                  )}
                  <h3 className="absolute bottom-3 left-4 right-4 font-serif-display text-xl font-bold text-white">
                    {place.name}
                  </h3>
                </div> : <div className="px-5 pt-5"><p className="text-xs font-semibold text-[#795b25]">{place.region}</p><h3 className="font-serif-display text-2xl">{place.name}</h3></div>}

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs sm:text-sm text-[#4A453D] leading-relaxed">
                    {place.description}
                  </p>

                  {place.highlights && place.highlights.length > 0 && (
                    <div className="pt-2 border-t border-[#EFE7D8]">
                      <div className="flex flex-wrap gap-1.5">
                        {place.highlights.map((h, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 rounded-md bg-[#FBF9F2] text-[#6E6659] border border-[#E5DEC9] text-[11px]"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Optional Activities & Add-ons (Displayed separately per requirement 5.1) */}
      {destination.optionalActivities && destination.optionalActivities.length > 0 && (
        <section className="py-12 max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#BD963D] mb-2">
              <PlusCircle className="w-3.5 h-3.5" />
              Optional Activities &amp; Excursions
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#18221D]">
              Customize Your Trip with Optional Add-ons
            </h2>

            {/* Clear disclaimer alert box */}
            <div className="mt-4 p-4 rounded-2xl bg-[#FFF6E9] border border-[#ECD1B0] flex items-start gap-3 text-xs sm:text-sm text-[#734A1E]">
              <AlertCircle className="w-4 h-4 text-[#BD963D] shrink-0 mt-0.5" />
              <p>
                <strong>Important Note:</strong> The activities listed below are optional enhancements. They are booked on request and are <strong>not included</strong> in the base package pricing.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destination.optionalActivities.map((act) => (
              <div
                key={act.id}
                className="rounded-2xl bg-[#FFFDF9] border border-[#E6DEC8] p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
              >
                {act.image && (
                  <div className="relative h-44 w-full rounded-xl overflow-hidden bg-[#EAE1D1]">
                    <img
                      src={act.image}
                      alt={act.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div>
                  <h4 className="font-serif-display text-lg font-bold text-[#18221D]">
                    {act.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#5C5549] leading-relaxed">
                    {act.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#EFE7D8] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#8C6D3F]">
                    {act.priceNote || "Available on request"}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        destination: destination.name,
                        package: `${primaryPackage?.name || destination.name} + ${act.title}`,
                      })
                    }
                    className="text-[#12391D] hover:text-[#BD963D] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Enquire Add-on</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Detailed Itinerary Section (Timeline view) */}
      <section className="py-12 bg-[#FBF9F2] border-t border-[#E6DEC8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8C6D3F] mb-2">
              <Calendar className="w-3.5 h-3.5 text-[#BD963D]" />
              Day-by-Day Schedule
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#18221D]">
              {primaryPackage?.name || destination.name} Itinerary
            </h2>
          </div>

          {primaryPackage?.itinerary && primaryPackage.itinerary.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Day selection tabs */}
              <div className="lg:col-span-4 space-y-2">
                {primaryPackage.itinerary.map((item) => {
                  const isActive = selectedItineraryDay === item.day;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => setSelectedItineraryDay(item.day)}
                      className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer flex items-center justify-between border ${
                        isActive
                          ? "bg-[#12391D] text-white border-[#12391D] shadow-md"
                          : "bg-[#FFFDF9] hover:bg-[#F3ECE0] text-[#18221D] border-[#E6DEC8]"
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <span
                          className={`text-xs uppercase font-bold tracking-wider block ${
                            isActive ? "text-[#E5B869]" : "text-[#8C6D3F]"
                          }`}
                        >
                          Day {item.day}
                        </span>
                        <h4 className="text-sm font-semibold truncate">
                          {item.title}
                        </h4>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-[#E5B869]" : "text-[#A99D8B]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Day Details Card */}
              <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-[#FFFDF9] border border-[#E6DEC8] shadow-sm">
                {(() => {
                  const dayData =
                    primaryPackage.itinerary.find(
                      (d) => d.day === selectedItineraryDay
                    ) || primaryPackage.itinerary[0];

                  return (
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE6D5] text-[#8C6D3F] text-xs font-bold uppercase tracking-wider">
                        Day {dayData.day} Detailed Plan
                      </div>
                      <h3 className="font-serif-display text-2xl sm:text-3xl text-[#18221D]">
                        {dayData.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#4A453D] leading-relaxed">
                        {dayData.description}
                      </p>

                      <div className="pt-6 border-t border-[#EFE7D8] flex items-center justify-between">
                        <span className="text-xs text-[#6E6659]">
                          Have specific preferences for this day?
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            openEnquiryModal({
                              destination: destination.name,
                              package: primaryPackage.name,
                            })
                          }
                          className="px-4 py-2 rounded-xl bg-[#12391D] hover:bg-[#184332] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Ask Travel Advisor
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-[#FFFDF9] border border-[#E6DEC8] text-center space-y-3">
              <HelpCircle className="w-8 h-8 text-[#BD963D] mx-auto" />
              <h3 className="font-serif-display text-xl text-[#18221D]">
                Itinerary Coming Soon
              </h3>
              <p className="text-sm text-[#6E6659] max-w-lg mx-auto">
                Share your dates and starting point to request a day-by-day plan for {destination.name}.
              </p>
              <button
                type="button"
                onClick={() =>
                  openEnquiryModal({
                    destination: destination.name,
                    package: primaryPackage?.name || `${destination.name} Package`,
                  })
                }
                className="mt-2 px-6 py-2.5 rounded-full bg-[#12391D] text-white text-xs font-semibold"
              >
                Request Itinerary via WhatsApp
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 7. Gallery Section */}
      {destination.gallery && destination.gallery.length > 0 && (
        <section className="py-12 max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8C6D3F] mb-1">
              Visual Highlights
            </span>
            <h2 className="font-serif-display text-3xl text-[#18221D]">
              Glimpses of {destination.name}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {destination.gallery.map((photo, i) => (
              <div
                key={i}
                className="relative h-56 rounded-2xl overflow-hidden bg-[#EAE1D1] group"
              >
                <img
                  src={photo.url}
                  alt={photo.caption || `${destination.name} photo`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {photo.caption && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-3">
                    <span className="text-xs text-white font-medium">
                      {photo.caption}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. Sticky / Prominent WhatsApp Enquiry Banner */}
      <section className="py-12 bg-[#12391D] text-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#BD963D]/20 border border-[#BD963D]/40 text-[#E5B869] text-xs font-semibold uppercase tracking-wider">
            Ready to Travel?
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold">
            Plan Your Journey to {destination.name} with SkyYatraa
          </h2>
          <p className="text-sm sm:text-base text-[#E5DEC9] max-w-2xl mx-auto leading-relaxed">
            Get instant quotes, customized itineraries, hotel details, and transparent pricing directly from our travel consultants over WhatsApp.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                openEnquiryModal({
                  destination: destination.name,
                  package: primaryPackage?.name || `${destination.name} Tour`,
                  duration: primaryPackage?.duration,
                })
              }
              className="px-8 py-3.5 rounded-full bg-[#BD963D] hover:bg-[#B27E35] active:scale-95 text-white font-semibold text-sm sm:text-base flex items-center gap-2.5 shadow-xl transition-all cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 text-white" />
              <span>Send WhatsApp Enquiry</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
