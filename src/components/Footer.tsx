"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import SkyYatraaLogo from "./SkyYatraaLogo";
import { SEED_DESTINATIONS, DEFAULT_SITE_SETTINGS } from "@/services/mock/seedData";
import { getSiteSettings } from "@/services/api/site-settings";
import { SiteSettings } from "@/types/siteSettings";
import { useTravel } from "@/context/TravelContext";
import { Phone, Mail, MapPin, ArrowUpRight, MessageSquare, Clock } from "lucide-react";

export default function Footer() {
  const { openEnquiryModal } = useTravel();
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  useEffect(() => {
    getSiteSettings().then(setSettings);
  }, []);

  const contact = settings.contact;

  return (
    <footer className="bg-[#0F231A] text-[#FBF9F2] border-t border-[#1F3D2F]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block p-1 rounded-2xl focus:outline-none"
              aria-label="SkyYatraa Home"
            >
              <SkyYatraaLogo variant="light" />
            </Link>
            <p className="text-sm text-[#D6CBB9] leading-relaxed max-w-sm">
              {settings.description ||
                "SkyYatraa is a dedicated travel agency curating romantic couple packages, sacred Himalayan pilgrimages, and memorable family holidays with personalized assistance."}
            </p>

            {/* WhatsApp Enquiry Quick CTA Box */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#184332] hover:bg-[#205741] border border-[#BD963D]/40 text-[#FBF9F2] text-xs font-semibold tracking-wide transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#E5B869]" />
                <span>Instant WhatsApp Enquiry</span>
              </button>
            </div>
          </div>

          {/* Col 2: Featured Packages & Destinations */}
          <div className="lg:col-span-3">
            <h4 className="font-serif-display text-lg text-[#E5B869] mb-4">
              Featured Destinations
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E2D9C8]">
              {SEED_DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="hover:text-[#E5B869] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{dest.name} ({dest.region})</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/destinations"
                  className="text-xs font-semibold text-[#E5B869] hover:underline inline-flex items-center gap-1 mt-2"
                >
                  View All Tour Destinations <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-serif-display text-lg text-[#E5B869] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E2D9C8]">
              <li>
                <Link href="/" className="hover:text-[#E5B869] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-[#E5B869] transition-colors">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#E5B869] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E5B869] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ destination: "Goa", package: "Goa Couple Package" })}
                  className="hover:text-[#E5B869] transition-colors text-left cursor-pointer"
                >
                  Enquire for Goa
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ destination: "Char Dham", package: "Char Dham Group Tour" })}
                  className="hover:text-[#E5B869] transition-colors text-left cursor-pointer"
                >
                  Enquire for Char Dham
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Agency Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="font-serif-display text-lg text-[#E5B869] mb-4">
              Agency Contact
            </h4>
            <div className="space-y-3 text-xs text-[#E2D9C8]">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#BD963D] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[#A99D8B] text-[11px]">Phone Consultation:</span>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="hover:text-[#E5B869] font-medium"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[#A99D8B] text-[11px]">WhatsApp Support:</span>
                  <a
                    href={`https://wa.me/${contact.whatsappNumber}?text=Hello%20SkyYatraa`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E5B869] font-medium"
                  >
                    {contact.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#BD963D] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[#A99D8B] text-[11px]">Email Enquiries:</span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-[#E5B869] font-medium"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#BD963D] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[#A99D8B] text-[11px]">Office Address:</span>
                  <span>{contact.address}, {contact.city}, {contact.state}, {contact.country}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#BD963D] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[#A99D8B] text-[11px]">Working Hours:</span>
                  <span>{contact.workingHours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A99D8B]">
          <p>© {new Date().getFullYear()} SkyYatraa. All rights reserved. Travel &amp; Tourism.</p>
          <div className="flex items-center gap-6">
            <span>Tagline: &ldquo;{settings.tagline}&rdquo;</span>
            <Link href="/about" className="hover:text-[#FBF9F2] transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-[#FBF9F2] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    <a className="block text-center pb-4 text-sm underline" href="/photo-credits.html">Goa photo credits</a>
    </footer>
  );
}
