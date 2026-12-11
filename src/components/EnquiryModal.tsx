"use client";

import React, { useState, useEffect } from "react";
import { X, Send, MessageSquare, MapPin, PackageCheck, AlertCircle, ShieldCheck } from "lucide-react";
import { getSiteSettings } from "@/services/api/site-settings";
import { SiteSettings } from "@/types/siteSettings";
import { DEFAULT_SITE_SETTINGS, SEED_PACKAGES } from "@/services/mock/seedData";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedDestination?: string;
  preselectedPackage?: string;
  duration?: string;
}

interface EnquiryFormProps {
  onClose: () => void;
  initialDestination: string;
  initialPackage: string;
  initialDuration: string;
}

function EnquiryModalForm({
  onClose,
  initialDestination,
  initialPackage,
  initialDuration,
}: EnquiryFormProps) {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [destination, setDestination] = useState(initialDestination);
  const [packageName, setPackageName] = useState(initialPackage);
  const [packageDuration, setPackageDuration] = useState(initialDuration);
  const [travellers, setTravellers] = useState(2);
  const [travelDate, setTravelDate] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load CMS site settings for WhatsApp business number
  useEffect(() => {
    let isMounted = true;
    getSiteSettings().then((settings) => {
      if (isMounted) setSiteSettings(settings);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const handlePackageChange = (newPackageName: string) => {
    setPackageName(newPackageName);
    const matched = SEED_PACKAGES.find((p) => p.name === newPackageName);
    if (matched) {
      setPackageDuration(matched.duration);
      setDestination(matched.destinationName);
    }
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = "Full name is required (at least 2 characters).";
    }

    const cleanedMobile = mobileNumber.replace(/\D/g, "");
    if (!cleanedMobile || cleanedMobile.length < 10) {
      errs.mobileNumber = "Please enter a valid 10-digit mobile number.";
    }

    if (!destination.trim()) {
      errs.destination = "Please select a destination.";
    }

    if (!packageName.trim()) {
      errs.packageName = "Please select a travel package.";
    }

    if (!travelDate) {
      errs.travelDate = "Please select your preferred travel date.";
    } else {
      const selected = new Date(travelDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        errs.travelDate = "Travel date must be today or a future date.";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Format WhatsApp message strictly per requirement
    const messageLines = [
      "Hello SkyYatraa,",
      "",
      "I would like to enquire about a travel package.",
      "",
      `Name: ${fullName.trim()}`,
      `Mobile: ${mobileNumber.trim()}`,
      `Destination: ${destination.trim()}`,
      `Package: ${packageName.trim()}`,
      `Duration: ${packageDuration.trim() || "As per package"}`,
      `Travellers: ${travellers}`,
      `Travel Date: ${travelDate}`,
      `Additional Requirements: ${additionalRequirements.trim() || "None"}`,
      "",
      "Please share more details.",
    ];

    const formattedMessage = messageLines.join("\n");
    const targetNumber = siteSettings.contact.whatsappNumber;
    const waUrl = `https://wa.me/${targetNumber.replace(/\D/g, "")}?text=${encodeURIComponent(formattedMessage)}`;

    // Open WhatsApp in a new tab so customer initiates sending
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setIsSubmitting(false);
    onClose();
  };

  return (
    <div
      className="relative w-full max-w-xl my-6 bg-[#FFFDF9] rounded-3xl border border-[#E5DEC9] shadow-2xl overflow-hidden transition-all text-[#18221D]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-[#12391D] via-[#184332] to-[#12391D] px-6 py-5 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#BD963D]/20 border border-[#BD963D]/40 flex items-center justify-center text-[#E5B869]">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 id="enquiry-modal-title" className="font-serif-display text-xl font-semibold">
              WhatsApp Quick Enquiry
            </h3>
            <p className="text-xs text-[#E5DEC9]">
              Connect directly with SkyYatraa&apos;s travel advisors
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close Enquiry Modal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
        {/* Row 1: Name & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6659] mb-1.5">
              Full Name <span className="text-[#BD963D]">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Rahul Sharma"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl bg-[#FBF9F2] border text-sm text-[#18221D] focus:outline-none focus:ring-2 focus:ring-[#BD963D]/30 ${
                errors.fullName ? "border-red-400" : "border-[#E5DEC9]"
              }`}
            />
            {errors.fullName && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6659] mb-1.5">
              Mobile Number <span className="text-[#BD963D]">*</span>
            </label>
            <input
              type="tel"
              placeholder="e.g. 9829012345"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl bg-[#FBF9F2] border text-sm text-[#18221D] focus:outline-none focus:ring-2 focus:ring-[#BD963D]/30 ${
                errors.mobileNumber ? "border-red-400" : "border-[#E5DEC9]"
              }`}
            />
            {errors.mobileNumber && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.mobileNumber}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Destination & Package */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6659] mb-1.5">
              Destination <span className="text-[#BD963D]">*</span>
            </label>
            <div className="relative">
              <select
                value={destination}
                onChange={(e) => {
                  const dest = e.target.value;
                  setDestination(dest);
                  const pkg = SEED_PACKAGES.find((p) => p.destinationName === dest);
                  if (pkg) {
                    setPackageName(pkg.name);
                    setPackageDuration(pkg.duration);
                  }
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FBF9F2] border border-[#E5DEC9] text-sm text-[#18221D] focus:outline-none focus:ring-2 focus:ring-[#BD963D]/30 appearance-none pr-8"
              >
                <option value="Goa">Goa</option>
                <option value="Char Dham">Char Dham</option>
                <option value="Kerala">Kerala</option>
                <option value="Custom Destination">Other / Custom Destination</option>
              </select>
              <MapPin className="w-4 h-4 text-[#BD963D] absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6659] mb-1.5">
              Package <span className="text-[#BD963D]">*</span>
            </label>
            <div className="relative">
              <select
                value={packageName}
                onChange={(e) => handlePackageChange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FBF9F2] border border-[#E5DEC9] text-sm text-[#18221D] focus:outline-none focus:ring-2 focus:ring-[#BD963D]/30 appearance-none pr-8"
              >
                <option value="Goa Tour Package">Goa Tour Package (₹7,500 per person)</option>
                <option value="Goa Couple Package">Goa Couple Package (3N/4D)</option>
                <option value="Char Dham Group Tour">Char Dham Group Tour (8N/9D)</option>
                <option value="Do Dham Yatra (Kedarnath & Badrinath)">Do Dham Yatra (4N/5D)</option>
                <option value="Kerala Tour Package">Kerala Tour Package (4N/5D)</option>
                <option value="Custom Itinerary Enquiry">Custom Itinerary Enquiry</option>
              </select>
              <PackageCheck className="w-4 h-4 text-[#BD963D] absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Row 3: Travellers & Travel Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6659] mb-1.5">
              Number of Travellers
            </label>
            <input
              type="number"
              min={1}
              max={50}
              value={travellers}
              onChange={(e) => setTravellers(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#FBF9F2] border border-[#E5DEC9] text-sm text-[#18221D] focus:outline-none focus:ring-2 focus:ring-[#BD963D]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6659] mb-1.5">
              Preferred Travel Date <span className="text-[#BD963D]">*</span>
            </label>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl bg-[#FBF9F2] border text-sm text-[#18221D] focus:outline-none focus:ring-2 focus:ring-[#BD963D]/30 ${
                errors.travelDate ? "border-red-400" : "border-[#E5DEC9]"
              }`}
            />
            {errors.travelDate && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.travelDate}
              </p>
            )}
          </div>
        </div>

        {/* Row 4: Additional Requirements */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6659] mb-1.5">
            Additional Requirements (Optional)
          </label>
          <textarea
            rows={2}
            placeholder="e.g. Vegetarian meal preferences, senior citizen assistance, flight booking assistance..."
            value={additionalRequirements}
            onChange={(e) => setAdditionalRequirements(e.target.value)}
            className="w-full px-4 py-2 rounded-xl bg-[#FBF9F2] border border-[#E5DEC9] text-sm text-[#18221D] focus:outline-none focus:ring-2 focus:ring-[#BD963D]/30 resize-none"
          />
        </div>

        {/* Privacy Notice per Requirement 6 */}
        <div className="p-3 rounded-xl bg-[#F4EFE6] border border-[#E6DEC8] flex items-start gap-2.5 text-xs text-[#5C5549] leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-[#12391D] shrink-0 mt-0.5" />
          <p>
            <strong>Privacy Assurance:</strong> The submitted details are used solely to generate your WhatsApp enquiry and connect you with SkyYatraa&apos;s travel team. We do not store or share your information.
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-6 rounded-2xl bg-[#12391D] hover:bg-[#184332] active:scale-[0.99] text-white font-medium text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer"
          >
            <Send className="w-4 h-4 text-[#E5B869]" />
            <span>Launch WhatsApp Chat</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function EnquiryModal({
  isOpen,
  onClose,
  preselectedDestination = "Goa",
  preselectedPackage = "Goa Couple Package",
  duration = "3 Nights / 4 Days",
}: EnquiryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <EnquiryModalForm
        key={`${preselectedDestination}-${preselectedPackage}`}
        onClose={onClose}
        initialDestination={preselectedDestination}
        initialPackage={preselectedPackage}
        initialDuration={duration}
      />
    </div>
  );
}
