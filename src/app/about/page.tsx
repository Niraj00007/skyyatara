"use client";

import React from "react";
import Link from "next/link";
import {
  Landmark,
  ShieldCheck,
  Headphones,
  Sparkles,
  ArrowRight,
  Award,
  MessageSquare,
} from "lucide-react";
import { SEED_DESTINATIONS } from "@/services/mock/seedData";
import { useTravel } from "@/context/TravelContext";

export default function AboutPage() {
  const { openEnquiryModal } = useTravel();

  return (
    <main className="flex-1 bg-[#FBF9F2] py-8 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 space-y-10">
        {/* Hero Card */}
        <div className="relative rounded-[28px] sm:rounded-[32px] overflow-hidden border border-[#D8C7AE] shadow-xl min-h-[440px] flex items-center">
          <img
            src="/travel/goa.jpg"
            alt="SkyYatraa Travel Agency"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1B14]/95 via-[#0C1B14]/75 to-transparent" />
          <div className="relative z-10 p-6 sm:p-12 lg:p-16 max-w-2xl text-[#FBF9F2]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[#E5B869] text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              About SkyYatraa
            </span>
            <h1 className="font-serif-display text-[34px] sm:text-[50px] leading-[1.08] font-bold">
              Your Journey, Our Passion
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#F5ECE0]/90 leading-relaxed">
              SkyYatraa is a premier boutique travel agency. From romantic couple getaways across Goa&apos;s sun-kissed coastlines to spiritually transformative Himalayan pilgrimages across Char Dham and rejuvenating retreats in Kerala, we tailor every detail so you travel with complete confidence.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/destinations"
                className="px-6 py-3 rounded-full bg-[#BD963D] hover:bg-[#B27E35] text-white text-sm font-semibold transition-colors"
              >
                Explore Destinations
              </Link>
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30 text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#E5B869]" />
                <span>WhatsApp Enquiry</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Landmark,
              title: "Hand-Picked Destinations",
              desc: "From North and South Goa beach resorts to the sacred altitude shrines of Yamunotri, Gangotri, Kedarnath, and Badrinath.",
            },
            {
              icon: Award,
              title: "Transparent Package Pricing",
              desc: "No hidden charges. Clear package inclusions covering verified hotels, transportation, sightseeing, and meal plans.",
            },
            {
              icon: ShieldCheck,
              title: "Verified Hill & Chauffeur Drivers",
              desc: "Door-to-door station/airport transfers in climate-controlled vehicles with experienced, sanitized drivers.",
            },
            {
              icon: Headphones,
              title: "Direct WhatsApp Assistance",
              desc: "Dedicated personal travel advisors available before and during your journey to ensure comfort and smooth coordination.",
            },
          ].map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl bg-[#FFFDF9] border border-[#E6DEC8] p-6 shadow-xs"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F2E6D0] text-[#94682A] border border-[#E2CFAF] flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" />
                </div>
                <h2 className="font-serif-display text-xl font-semibold text-[#18221D]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#5C5549] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Featured Collections */}
        <div className="rounded-3xl bg-[#FFFDF9] border border-[#E6DEC8] p-6 sm:p-10">
          <div className="max-w-xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F] block mb-1">
              Popular Holiday Collections
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl text-[#18221D]">
              Explore Our Signature Journeys
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {SEED_DESTINATIONS.map((dest) => (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="group rounded-2xl overflow-hidden border border-[#E6DEC8] bg-[#FBF9F2] block hover:shadow-lg transition-all"
              >
                <div className="h-44 w-full overflow-hidden relative">
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-semibold">
                    {dest.region}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-serif-display text-lg font-bold text-[#18221D] group-hover:text-[#12391D]">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-[#6E6659] mt-1 line-clamp-2">
                    {dest.tagline}
                  </p>
                  <span className="text-xs font-semibold text-[#BD963D] inline-flex items-center gap-1 mt-3">
                    View Packages <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
