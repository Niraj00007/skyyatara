"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Clock, MessageSquare, Sparkles, CheckCircle2 } from "lucide-react";
import { TravelPackage } from "@/types/package";
import { getFeaturedPackages } from "@/services/api/packages";
import { useTravel } from "@/context/TravelContext";

export default function FeaturedPackagesSection() {
  const { openEnquiryModal } = useTravel();
  const [packages, setPackages] = useState<TravelPackage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedPackages()
      .then((data) => {
        setPackages(data);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section className="relative w-full py-12 sm:py-16 bg-[#FBF9F2]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE6D5] border border-[#DFCBB0] text-xs font-bold uppercase tracking-widest text-[#8C6D3F] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#BD963D]" />
              <span>Signature Travel Collections</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] text-[#18221D] leading-tight">
              Featured Holiday Packages
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6E6659] max-w-2xl leading-relaxed">
              Curated travel journeys hand-crafted by SkyYatraa. From sun-kissed Goan coastal retreats to revered Himalayan pilgrimages.
            </p>
          </div>

          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#12391D] hover:text-[#BD963D] transition-colors group shrink-0"
          >
            <span>View All Destinations</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="h-[460px] rounded-3xl bg-[#EFE7D8]/60 animate-pulse border border-[#E5DEC9]"
              />
            ))}
          </div>
        )}

        {/* Featured Package Cards */}
        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="group relative rounded-3xl bg-[#FFFDF9] border border-[#E6DEC8] hover:border-[#BD963D] shadow-[0_12px_40px_-15px_rgba(24,34,29,0.08)] hover:shadow-[0_20px_50px_-12px_rgba(198,147,75,0.18)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Top Image Banner */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#EAE2D2]">
                  <img
                    src={pkg.heroImage}
                    alt={`${pkg.destinationName} - ${pkg.name}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                  {/* Badges on Image */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#FBF9F2] text-xs font-semibold uppercase tracking-wider border border-white/20">
                      {pkg.destinationName}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#12391D]/90 backdrop-blur-md text-[#E5B869] text-xs font-bold border border-[#BD963D]/40">
                      {pkg.packageType}
                    </span>
                  </div>

                  {/* Destination & Package Title Over Image */}
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <div className="flex items-center gap-2 text-xs text-[#E5DEC9] mb-1">
                      <Clock className="w-3.5 h-3.5 text-[#E5B869]" />
                      <span className="font-semibold">{pkg.duration}</span>
                    </div>
                    <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                      {pkg.name}
                    </h3>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    {/* Price Tag */}
                    <div className="flex items-baseline gap-2">
                      {pkg.isPriceOnRequest || !pkg.price ? (
                        <div>
                          <span className="text-xl sm:text-2xl font-bold text-[#12391D]">
                            Price on Request
                          </span>
                          <span className="text-xs text-[#6E6659] ml-2">
                            (Configurable via CMS)
                          </span>
                        </div>
                      ) : (
                        <div>
                          <span className="text-2xl sm:text-3xl font-bold text-[#12391D]">
                            {pkg.priceFormatted}
                          </span>
                          {pkg.pricingBasis && (
                            <span className="text-xs font-semibold text-[#6E6659] uppercase tracking-wider ml-2">
                              / {pkg.pricingBasis}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Short Description */}
                    <p className="text-sm text-[#4A453D] leading-relaxed">
                      {pkg.shortDescription}
                    </p>

                    {/* Key Inclusions Preview */}
                    {pkg.inclusions && pkg.inclusions.length > 0 && (
                      <div className="pt-2">
                        <span className="block text-xs font-bold uppercase tracking-wider text-[#8C6D3F] mb-2">
                          Key Inclusions:
                        </span>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#5C5549]">
                          {pkg.inclusions.slice(0, 4).map((inc, i) => (
                            <li key={i} className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#12391D] shrink-0" />
                              <span className="truncate">{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons: Explore Package + Enquire Now */}
                  <div className="pt-4 border-t border-[#EFE7D8] flex flex-col sm:flex-row items-center gap-3">
                    <Link
                      href={`/destinations/${pkg.destinationSlug}`}
                      className="w-full sm:w-1/2 py-3 px-4 rounded-xl bg-[#FBF9F2] hover:bg-[#F3ECE0] border border-[#D8C7AE] text-[#18221D] text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors group/btn"
                    >
                      <span>Explore Package</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#BD963D] transition-transform group-hover/btn:translate-x-1" />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        openEnquiryModal({
                          destination: pkg.destinationName,
                          package: pkg.name,
                          duration: pkg.duration,
                        })
                      }
                      className="w-full sm:w-1/2 py-3 px-4 rounded-xl bg-[#12391D] hover:bg-[#184332] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-[#E5B869]" />
                      <span>Enquire Now</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
