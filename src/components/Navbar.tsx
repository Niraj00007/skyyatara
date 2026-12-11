"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Phone,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Compass,
  MessageSquare,
} from "lucide-react";
import { callNumber } from "@/app/contact";
import SkyYatraaLogo from "./SkyYatraaLogo";
import { useTravel } from "@/context/TravelContext";
import { SEED_DESTINATIONS } from "@/services/mock/seedData";
import { GLOBE_CITY_ORDER, CITIES_DATA } from "@/data/travelData";

export default function Navbar() {
  const pathname = usePathname();
  const {
    setSearchModalOpen,
    openEnquiryModal,
  } = useTravel();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/destinations", label: "Destinations", hasDropdown: true },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FBF9F2]/95 backdrop-blur-md border-b border-[#E6DEC8] transition-all">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link
          href="/"
          className="focus:outline-none group shrink-0"
          aria-label="SkyYatraa Home"
        >
          <SkyYatraaLogo />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#2A332D]">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setDestDropdownOpen(true)}
                  onMouseLeave={() => setDestDropdownOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`inline-flex items-center gap-1 py-2 transition-colors ${
                      active
                        ? "text-[#12391D] font-semibold"
                        : "hover:text-[#BD963D]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown className="w-4 h-4 opacity-70" />
                  </Link>
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#BD963D]" />
                  )}

                  {/* Destinations Hover Mega Menu */}
                  {destDropdownOpen && (
                    <div className="absolute left-0 top-full pt-2 w-[500px] z-50">
                      <div className="rounded-2xl bg-[#FFFDF9] border border-[#E5DEC9] shadow-2xl p-4 grid grid-cols-2 gap-2">
                        <div className="col-span-2 pb-2 mb-1 border-b border-[#EFE7D8] flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F]">
                            Featured Packages &amp; Destinations
                          </span>
                          <Link
                            href="/destinations"
                            onClick={() => setDestDropdownOpen(false)}
                            className="text-xs font-semibold text-[#12391D] hover:text-[#BD963D] inline-flex items-center gap-1"
                          >
                            All Destinations <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>

                        {/* Featured Destinations: Goa, Char Dham, Kerala */}
                        {SEED_DESTINATIONS.map((dest) => (
                          <Link
                            key={dest.id}
                            href={`/destinations/${dest.slug}`}
                            onClick={() => setDestDropdownOpen(false)}
                            className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#F4ECE0] transition-colors group"
                          >
                            <img
                              src={dest.heroImage}
                              alt={dest.name}
                              className="w-10 h-10 rounded-full object-cover border border-[#BD963D] shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#18221D] group-hover:text-[#12391D] truncate">
                                {dest.name}
                              </p>
                              <p className="text-[11px] text-[#6E6659] truncate">
                                {dest.state} • {dest.region}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 transition-colors ${
                  active
                    ? "text-[#12391D] font-semibold"
                    : "hover:text-[#BD963D]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#BD963D]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions & Enquire Now CTA */}
        <div className="flex items-center gap-0.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchModalOpen(true)}
            className="p-2.5 rounded-full text-[#2A332D] hover:bg-[#EFE6D5] hover:text-[#12391D] transition-colors cursor-pointer"
            aria-label="Search destinations or packages"
            title="Search"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.8} />
          </button>

          <a href={`tel:+${callNumber}`} aria-label="Call Skyyatra Holidays"
            className="inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-full border border-[#BD963D] px-2 sm:px-4 text-sm font-semibold text-[#12391D] hover:bg-[#EFE6D5]">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Call</span>
          </a>

          {/* Primary CTA: Enquire Now Button */}
          <button
            type="button"
            onClick={() => openEnquiryModal({ destination: "Goa", package: "Goa Couple Package" })}
            className="inline-flex items-center justify-center gap-2 min-w-10 min-h-10 px-2 sm:px-5 py-2.5 rounded-full bg-[#12391D] hover:bg-[#184332] text-white text-sm font-medium shadow-sm hover:shadow transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#E5B869]" />
            <span className="sr-only sm:not-sr-only">Enquire Now</span>
          </button>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-full text-[#18221D] hover:bg-[#EFE6D5] transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FBF9F2] border-b border-[#E6DEC8] px-4 pt-3 pb-6 space-y-5 shadow-xl">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-base font-medium ${
                  isActive(link.href)
                    ? "bg-[#12391D] text-white"
                    : "text-[#18221D] hover:bg-[#EFE6D5]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Quick Destination Pills on Mobile */}
          <div className="pt-3 border-t border-[#E6DEC8]">
            <p className="px-2 text-xs font-bold uppercase tracking-wider text-[#8C6D3F] mb-2.5 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#BD963D]" />
              Featured Destinations
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SEED_DESTINATIONS.map((dest) => (
                <Link
                  key={dest.id}
                  href={`/destinations/${dest.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-[#E5DEC9] text-xs font-semibold text-[#18221D]"
                >
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="w-7 h-7 rounded-full object-cover shrink-0"
                  />
                  <span className="truncate">{dest.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openEnquiryModal();
              }}
              className="w-full py-3 rounded-full bg-[#12391D] text-white text-center text-sm font-semibold shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#E5B869]" />
              <span>WhatsApp Enquiry</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
