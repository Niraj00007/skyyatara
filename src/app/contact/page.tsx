"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getSiteSettings } from "@/services/api/site-settings";
import { DEFAULT_SITE_SETTINGS } from "@/services/mock/seedData";
import { SiteSettings } from "@/types/siteSettings";
import { useTravel } from "@/context/TravelContext";

export default function ContactPage() {
  const { openEnquiryModal } = useTravel();
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  useEffect(() => {
    getSiteSettings().then(setSettings);
  }, []);

  const contact = settings.contact;

  return (
    <main className="flex-1 bg-[#FBF9F2] py-10 sm:py-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Header Banner */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFE6D5] border border-[#DFCBB0] text-xs font-bold uppercase tracking-widest text-[#8C6D3F]">
            <Sparkles className="w-3.5 h-3.5 text-[#BD963D]" />
            Get In Touch
          </div>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#18221D]">
            Connect with SkyYatraa
          </h1>
          <p className="text-sm sm:text-base text-[#6E6659] leading-relaxed">
            Have questions about our Goa couple packages, Char Dham pilgrimages, or customized tours? Reach out to our dedicated travel consultants today.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-[#FFFDF9] border border-[#E6DEC8] p-6 sm:p-8 space-y-6 shadow-sm">
              <h2 className="font-serif-display text-2xl font-bold text-[#18221D] border-b border-[#EFE7D8] pb-4">
                Office &amp; Help Desk
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#12391D]/10 text-[#12391D] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#12391D]" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-[#8C6D3F] block">
                      Phone Consultation
                    </span>
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="font-semibold text-base text-[#18221D] hover:text-[#BD963D] transition-colors"
                    >
                      {contact.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#6E6659] mt-0.5">
                      Call our travel advisory team
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-[#188038]" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-[#8C6D3F] block">
                      WhatsApp Quick Support
                    </span>
                    <a
                      href={`https://wa.me/${contact.whatsappNumber}?text=Hello%20SkyYatraa`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-base text-[#18221D] hover:text-[#BD963D] transition-colors"
                    >
                      {contact.whatsappDisplay}
                    </a>
                    <p className="text-xs text-[#6E6659] mt-0.5">
                      Immediate chat response for package details
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#BD963D]/15 text-[#BD963D] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-[#8C6D3F] block">
                      Email Inquiries
                    </span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-semibold text-base text-[#18221D] hover:text-[#BD963D] transition-colors"
                    >
                      {contact.email}
                    </a>
                    <p className="text-xs text-[#6E6659] mt-0.5">
                      Send us your custom group tour requirements
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#F2E6D0] text-[#8C6D3F] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-[#8C6D3F] block">
                      Office Location
                    </span>
                    <p className="font-semibold text-[#18221D]">
                      {contact.address}
                    </p>
                    <p className="text-xs text-[#6E6659]">
                      {contact.city}, {contact.state}, {contact.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#FBF9F2] border border-[#E5DEC9] text-[#6E6659] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-[#8C6D3F] block">
                      Working Hours
                    </span>
                    <p className="font-semibold text-[#18221D]">
                      {contact.workingHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy notice banner */}
            <div className="rounded-2xl bg-[#F4EFE6] border border-[#E6DEC8] p-4 flex items-start gap-3 text-xs text-[#5C5549] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#12391D] shrink-0 mt-0.5" />
              <p>
                <strong>Privacy Assurance:</strong> SkyYatraa never shares visitor contact details. Any submitted inquiry connects directly to our verified WhatsApp business advisors.
              </p>
            </div>
          </div>

          {/* Right Column: Direct Interactive WhatsApp Form Launcher */}
          <div className="lg:col-span-7 rounded-3xl bg-[#FFFDF9] border border-[#E6DEC8] p-6 sm:p-10 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F] block mb-1">
                Fast Response System
              </span>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#18221D]">
                Launch an Instant WhatsApp Enquiry
              </h2>
              <p className="mt-2 text-sm text-[#6E6659] leading-relaxed">
                Click below to launch our pre-filled WhatsApp enquiry form. Select your preferred package (Goa Couple, Char Dham Yatra, Kerala, etc.), date, and group size for an immediate custom quote.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FBF9F2] border border-[#E5DEC9] space-y-4">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#12391D] block">
                  Select a Travel Package:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        destination: "Goa",
                        package: "Goa Tour Package",
                        duration: "Confirm on enquiry",
                      })
                    }
                    className="p-4 rounded-xl bg-white border border-[#E5DEC9] hover:border-[#BD963D] text-left hover:shadow-md transition-all cursor-pointer"
                  >
                    <span className="text-xs font-bold text-[#BD963D] uppercase block">
                      Goa
                    </span>
                    <h3 className="font-serif-display font-bold text-sm text-[#18221D]">
                      Goa Tour Package
                    </h3>
                    <p className="text-xs text-[#6E6659] mt-1">₹7,500 / person</p>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        destination: "Goa",
                        package: "Goa Couple Package",
                        duration: "3 Nights / 4 Days",
                      })
                    }
                    className="p-4 rounded-xl bg-white border border-[#E5DEC9] hover:border-[#BD963D] text-left hover:shadow-md transition-all cursor-pointer"
                  >
                    <span className="text-xs font-bold text-[#BD963D] uppercase block">
                      Goa (3N/4D)
                    </span>
                    <h3 className="font-serif-display font-bold text-sm text-[#18221D]">
                      Goa Couple Package
                    </h3>
                    <p className="text-xs text-[#6E6659] mt-1">₹20,000 / couple</p>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        destination: "Char Dham",
                        package: "Char Dham Group Tour",
                        duration: "8 Nights / 9 Days",
                      })
                    }
                    className="p-4 rounded-xl bg-white border border-[#E5DEC9] hover:border-[#BD963D] text-left hover:shadow-md transition-all cursor-pointer"
                  >
                    <span className="text-xs font-bold text-[#BD963D] uppercase block">
                      Char Dham (8N/9D)
                    </span>
                    <h3 className="font-serif-display font-bold text-sm text-[#18221D]">
                      Char Dham Group Tour
                    </h3>
                    <p className="text-xs text-[#6E6659] mt-1">₹16,500 / person</p>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        destination: "Char Dham",
                        package: "Do Dham Yatra (Kedarnath & Badrinath)",
                        duration: "4 Nights / 5 Days",
                      })
                    }
                    className="p-4 rounded-xl bg-white border border-[#E5DEC9] hover:border-[#BD963D] text-left hover:shadow-md transition-all cursor-pointer"
                  >
                    <span className="text-xs font-bold text-[#BD963D] uppercase block">
                      Do Dham (4N/5D)
                    </span>
                    <h3 className="font-serif-display font-bold text-sm text-[#18221D]">
                      Do Dham Pilgrimage
                    </h3>
                    <p className="text-xs text-[#6E6659] mt-1">₹13,000</p>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        destination: "Kerala",
                        package: "Kerala Tour Package",
                        duration: "4 Nights / 5 Days",
                      })
                    }
                    className="p-4 rounded-xl bg-white border border-[#E5DEC9] hover:border-[#BD963D] text-left hover:shadow-md transition-all cursor-pointer"
                  >
                    <span className="text-xs font-bold text-[#BD963D] uppercase block">
                      Kerala (4N/5D)
                    </span>
                    <h3 className="font-serif-display font-bold text-sm text-[#18221D]">
                      Kerala Tour Package
                    </h3>
                    <p className="text-xs text-[#6E6659] mt-1">₹25,000 / person · Munnar 2N, Thekkady 1N, Alleppey 1N</p>
                  </button>
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => openEnquiryModal()}
                  className="w-full py-4 px-6 rounded-2xl bg-[#12391D] hover:bg-[#184332] active:scale-[0.99] text-white font-medium text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5 text-[#E5B869]" />
                  <span>Open WhatsApp Enquiry Form</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    <figure className="contact-brand-banner">
        <a href="/brand/contact-banner.webp" aria-label="Open the full-size Skyyatra Holidays contact card">
          <Image src="/brand/contact-banner.webp" alt="Skyyatra Holidays contact card. Call 78369 20936 or 92204 87586." width={1600} height={800} sizes="(max-width: 900px) 94vw, 900px" />
        </a>
      </figure>
    </main>
  );
}
