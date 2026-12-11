"use client";

import React from "react";
import { CITIES_DATA } from "@/data/travelData";
import Link from "next/link";
import { Check, Download, Sparkles, Plane, ArrowLeft } from "lucide-react";
import { useTravel } from "@/context/TravelContext";

export default function ConfirmationSection() {
  const { latestBooking, setVoucherModalBooking, downloadItinerary } =
    useTravel();

  const travelersLabel =
    latestBooking.children > 0
      ? `${latestBooking.adults} Adult${
          latestBooking.adults > 1 ? "s" : ""
        }, ${latestBooking.children} Child${
          latestBooking.children > 1 ? "ren" : ""
        }`
      : `${latestBooking.adults} Adult${latestBooking.adults > 1 ? "s" : ""}`;

  return (
    <section className="relative w-full py-6 sm:py-12 bg-[#FBF9F2]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="relative rounded-[28px] sm:rounded-[32px] bg-[#FBF9F2] border border-[#E6DEC8] shadow-[0_20px_60px_-20px_rgba(24,34,29,0.08)] overflow-hidden pt-8 sm:pt-12 flex flex-col items-center text-center">
          {/* Decorative airplane in top right */}
          <div className="hidden sm:flex absolute top-8 right-12 items-center gap-1 text-[#BD963D]/70 pointer-events-none">
            <Plane className="w-6 h-6 -rotate-12" />
          </div>

          {/* Green Checkmark Circle */}
          <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full bg-[#2B6E46] text-white flex items-center justify-center shadow-[0_10px_25px_rgba(43,110,70,0.35)] z-10">
            <Check className="w-8 h-8" strokeWidth={2.8} />
          </div>

          {/* Confirmation Heading & Subtitle */}
          <h1 className="font-serif-display text-[32px] sm:text-[46px] text-[#18221D] mt-5 leading-tight z-10 px-4">
            Booking Confirmed!
          </h1>
          <p className="text-[15px] sm:text-[18px] text-[#4A453D] mt-1.5 z-10 px-4">
            Your{" "}
            <span className="font-semibold text-[#18221D]">
              {latestBooking.experienceTitle}
            </span>{" "}
            is all set.
          </p>

          {/* 3-Column Booking Details Summary Box */}
          <div className="mt-7 sm:mt-8 mx-4 sm:mx-auto w-[calc(100%-2rem)] max-w-[650px] rounded-2xl bg-[#FFFDF9] border border-[#E5DEC9] shadow-sm p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 z-10 text-left">
            <div className="sm:pr-5">
              <span className="block text-[12px] text-[#6E6659]">
                Booking ID
              </span>
              <span className="block text-[16px] font-bold text-[#18221D] tracking-wide mt-0.5">
                {latestBooking.bookingId}
              </span>
            </div>

            <div className="sm:border-x sm:border-[#E6DEC8] sm:px-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#EFE7D8]">
              <span className="block text-[12px] text-[#6E6659]">Date</span>
              <span className="block text-[16px] font-bold text-[#18221D] mt-0.5">
                {latestBooking.date}
              </span>
            </div>

            <div className="sm:pl-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#EFE7D8]">
              <span className="block text-[12px] text-[#6E6659]">
                Travelers
              </span>
              <span className="block text-[16px] font-bold text-[#18221D] mt-0.5">
                {travelersLabel}
              </span>
            </div>
          </div>

          {/* 2 Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 px-4 z-10">
            <button
              type="button"
              onClick={() => setVoucherModalBooking(latestBooking)}
              className="px-7 py-3.5 rounded-full bg-[#12391D] hover:bg-[#194735] text-[#FBF9F2] text-[14px] font-semibold shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              View Booking Details
            </button>

            <button
              type="button"
              onClick={() => downloadItinerary(latestBooking)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F5EFE4] hover:bg-[#EAE0CE] text-[#18221D] border border-[#D8CBB5] text-[14px] font-semibold shadow-xs transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#8C6D3F]" />
              <span>Download Itinerary</span>
            </button>
          </div>

          {/* Secondary Link to Continue Exploring */}
          <div className="mt-4 z-10">
            <Link
              href={`/destinations/${latestBooking.cityId}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6659] hover:text-[#12391D] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Explore More in {latestBooking.cityName}</span>
            </Link>
          </div>

          {/* Tagline with Sparkles */}
          <div className="mt-8 mb-2 flex items-center justify-center gap-2 sm:gap-3 px-4 z-20">
            <Sparkles className="w-4 h-4 text-[#BD963D] shrink-0" />
            <p className="font-serif-display text-[16px] sm:text-[20px] text-[#2A332D] text-center font-medium leading-relaxed">
              Your journey to {latestBooking.cityName}
            </p>
            <Sparkles className="w-4 h-4 text-[#BD963D] shrink-0" />
          </div>

          {/* Bottom Panoramic Heritage Skyline Illustration (Full skyline, never cut off) */}
          <div className="w-full mt-2 select-none pointer-events-none">
            <img
              src={CITIES_DATA[latestBooking.cityId]?.heroImage || "/brand/skyyatra.png"}
              alt={latestBooking.cityName}
              className="w-full h-auto max-h-[360px] sm:max-h-[440px] object-cover object-center block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
