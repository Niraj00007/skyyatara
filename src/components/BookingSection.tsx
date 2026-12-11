"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Clock,
  Ticket,
  UserCheck,
  Globe,
  Car,
  Utensils,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Lock,
  ShieldCheck,
  CheckCircle2,
  Headphones,
  CreditCard,
  Smartphone,
  Wallet,
  User,
  Mail,
  Phone,
  Building2,
} from "lucide-react";
import { getAllExperiences, getExperienceById } from "@/data/travelData";
import { useTravel, formatINR } from "@/context/TravelContext";

const MONTHS = [
  "November 2026",
  "December 2026",
  "January 2027",
  "February 2027",
  "March 2027",
];

const CALENDAR_DAYS_GRID = [
  null,
  null,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
];

const PAYMENT_METHODS = [
  {
    id: "card",
    label: "Credit / Debit Card",
    icon: CreditCard,
    badgeBg: "bg-[#1A4B8C]",
  },
  { id: "upi", label: "UPI", icon: Smartphone, badgeBg: "bg-[#12391D]" },
  { id: "paypal", label: "PayPal", icon: Wallet, badgeBg: "bg-[#003087]" },
  {
    id: "intl",
    label: "International Card",
    icon: Globe,
    badgeBg: "bg-[#2B547E]",
  },
] as const;

export default function BookingSection() {
  const router = useRouter();
  const { draftBooking, updateDraftBooking, createBooking } = useTravel();

  const [paymentMethod, setPaymentMethod] = useState<string>("card");
  const [cardNumber, setCardNumber] = useState<string>("4532 •••• •••• 8842");
  const [cardExpiry, setCardExpiry] = useState<string>("08/29");
  const [cardCvv, setCardCvv] = useState<string>("842");
  const [upiId, setUpiId] = useState<string>("aarav.rathore@okicici");
  const [agreedTerms, setAgreedTerms] = useState<boolean>(true);
  const [formError, setFormError] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const allExperiences = getAllExperiences();
  const currentExp = getExperienceById(draftBooking.experienceId);
  const inclusionIcons = [Clock, Ticket, UserCheck, Globe, Car, Utensils];

  // Dynamic Price Calculation
  const adultTotal = currentExp.price * draftBooking.adults;
  const childUnitPrice = Math.round(currentExp.price * 0.5);
  const childTotal = childUnitPrice * draftBooking.children;
  const grandTotal = adultTotal + childTotal;

  const handleMonthPrev = () => {
    const idx = MONTHS.indexOf(draftBooking.monthYear);
    const prevIdx = (idx - 1 + MONTHS.length) % MONTHS.length;
    updateDraftBooking({ monthYear: MONTHS[prevIdx] });
  };

  const handleMonthNext = () => {
    const idx = MONTHS.indexOf(draftBooking.monthYear);
    const nextIdx = (idx + 1) % MONTHS.length;
    updateDraftBooking({ monthYear: MONTHS[nextIdx] });
  };

  const handlePayClick = () => {
    if (!draftBooking.guestName.trim() || !draftBooking.guestEmail.trim()) {
      setFormError("Please enter the lead traveler's name and email address.");
      return;
    }
    if (!agreedTerms) {
      setFormError("Please accept the Terms & Conditions to complete booking.");
      return;
    }
    setFormError("");
    setIsProcessing(true);
    const selectedMethodObj =
      PAYMENT_METHODS.find((m) => m.id === paymentMethod) || PAYMENT_METHODS[0];

    setTimeout(() => {
      createBooking(selectedMethodObj.label);
      setIsProcessing(false);
      router.push("/booking/confirmation");
    }, 500);
  };

  return (
    <section className="relative w-full py-6 sm:py-10 bg-[#FBF9F2]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="rounded-[28px] sm:rounded-[32px] bg-[#FBF9F2] border border-[#E6DEC8] shadow-[0_20px_60px_-20px_rgba(24,34,29,0.08)] p-5 sm:p-10 lg:p-12">
          {/* Top Experience Selector Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-5 border-b border-[#EFE7D8]">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D3F] block mb-1">
                Instant Reservation &amp; Concierge Checkout
              </span>
              <h2 className="font-serif-display text-[28px] sm:text-[36px] text-[#18221D] leading-tight">
                Reserve Your Curated Experience
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="exp-select"
                className="text-xs font-semibold text-[#5C564B] shrink-0"
              >
                Switch Tour:
              </label>
              <select
                id="exp-select"
                value={currentExp.id}
                onChange={(e) =>
                  updateDraftBooking({ experienceId: e.target.value })
                }
                className="px-4 py-2.5 rounded-xl bg-white border border-[#DCD0BC] text-xs sm:text-sm font-semibold text-[#18221D] focus:outline-none focus:border-[#BD963D] cursor-pointer"
              >
                {allExperiences.map((exp) => (
                  <option key={exp.id} value={exp.id}>
                    {exp.cityName}: {exp.title} ({exp.formattedPrice}/adult)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 3-Column Booking Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* COLUMN 1: Select Your Experience (Cols 1-4) */}
            <div className="lg:col-span-4 flex flex-col">
              <h3 className="font-serif-display text-[22px] sm:text-[26px] text-[#18221D] pb-3 border-b border-[#E6DEC8]">
                Select Your Experience
              </h3>

              <div className="mt-5 rounded-2xl bg-[#FFFDF9] border border-[#E6DEC8] p-4 shadow-xs">
                <div className="relative h-44 sm:h-48 w-full rounded-xl overflow-hidden bg-[#EFE6D5]">
                  <img
                    src={currentExp.image}
                    alt={currentExp.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#12391D]/90 text-white text-[11px] font-semibold">
                    {currentExp.cityName} • {currentExp.category}
                  </span>
                </div>

                <h4 className="font-serif-display text-[22px] sm:text-[24px] font-semibold text-[#18221D] mt-4">
                  {currentExp.title}
                </h4>
                <p className="text-[13px] text-[#6E6659] mt-0.5">
                  {currentExp.bookingSubtitle}
                </p>

                {/* 2x3 Inclusions Grid */}
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {currentExp.inclusions.map((inc, idx) => {
                    const IconComp = inclusionIcons[idx % inclusionIcons.length];
                    return (
                      <div
                        key={inc}
                        className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F7F2E7] border border-[#EAE0CE] text-[12px] font-medium text-[#2A332D]"
                      >
                        <IconComp className="w-3.5 h-3.5 text-[#94682A] shrink-0" />
                        <span className="truncate">{inc}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Transparent Price Breakdown Box */}
                <div className="mt-5 pt-4 border-t border-[#EFE7D8] space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-[#5C564B]">
                    <span>
                      Base Tariff ({formatINR(currentExp.price)} ×{" "}
                      {draftBooking.adults} Adult
                      {draftBooking.adults > 1 ? "s" : ""})
                    </span>
                    <span className="font-semibold text-[#18221D]">
                      {formatINR(adultTotal)}
                    </span>
                  </div>
                  {draftBooking.children > 0 && (
                    <div className="flex items-center justify-between text-[#5C564B]">
                      <span>
                        Children ({formatINR(childUnitPrice)} ×{" "}
                        {draftBooking.children})
                      </span>
                      <span className="font-semibold text-[#18221D]">
                        {formatINR(childTotal)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-[#2B6E46]">
                    <span>Monument Entry &amp; Concierge Taxes</span>
                    <span className="font-semibold">Included</span>
                  </div>
                  <div className="pt-2 border-t border-[#EFE7D8] flex items-center justify-between text-sm font-bold text-[#12391D]">
                    <span>Total Payable</span>
                    <span>{formatINR(grandTotal)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMN 2: Choose Date & Select Travelers (Cols 5-8) */}
            <div className="lg:col-span-4 flex flex-col lg:border-x lg:border-[#EAE0CE] lg:px-8">
              <h3 className="font-serif-display text-[22px] sm:text-[26px] text-[#18221D] pb-3 border-b border-[#E6DEC8]">
                Choose Date
              </h3>

              {/* Calendar Card */}
              <div className="mt-5 rounded-2xl bg-[#FFFDF9] border border-[#E6DEC8] p-4 sm:p-5 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <button
                    type="button"
                    onClick={handleMonthPrev}
                    aria-label="Previous month"
                    className="w-7 h-7 rounded-full hover:bg-[#F2E6D0] flex items-center justify-center text-[#4A453D] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-[15px] font-bold text-[#18221D]">
                    {draftBooking.monthYear}
                  </span>
                  <button
                    type="button"
                    onClick={handleMonthNext}
                    aria-label="Next month"
                    className="w-7 h-7 rounded-full hover:bg-[#F2E6D0] flex items-center justify-center text-[#4A453D] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-[#7A7164] mb-2">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>

                <div className="grid grid-cols-7 gap-y-1.5 text-center">
                  {CALENDAR_DAYS_GRID.map((day, idx) => {
                    if (day === null) {
                      return <span key={`empty-${idx}`} className="h-8" />;
                    }
                    const isSelected = day === draftBooking.day;
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => updateDraftBooking({ day })}
                        className={`w-8 h-8 mx-auto rounded-full text-[13px] font-medium flex items-center justify-center transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#12391D] text-white font-bold shadow-sm scale-105"
                            : "text-[#2A332D] hover:bg-[#EFE4D0] hover:text-[#12391D]"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Select Travelers Section */}
              <div className="mt-6">
                <h4 className="font-serif-display text-[22px] text-[#18221D] mb-3">
                  Select Travelers
                </h4>

                <div className="space-y-3 rounded-2xl bg-[#FFFDF9] border border-[#E6DEC8] p-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#EFE7D8]">
                    <div>
                      <span className="text-[14px] font-semibold text-[#18221D] block">
                        Adults (18+)
                      </span>
                      <span className="text-[11px] text-[#6E6659]">
                        {formatINR(currentExp.price)} per adult
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          updateDraftBooking({
                            adults: Math.max(1, draftBooking.adults - 1),
                          })
                        }
                        aria-label="Decrease adults"
                        className="w-8 h-8 rounded-lg bg-[#F3ECE0] hover:bg-[#E5D8C3] border border-[#DFD2BC] flex items-center justify-center text-[#18221D] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center text-[15px] font-bold text-[#18221D]">
                        {draftBooking.adults}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraftBooking({
                            adults: Math.min(12, draftBooking.adults + 1),
                          })
                        }
                        aria-label="Increase adults"
                        className="w-8 h-8 rounded-lg bg-[#F3ECE0] hover:bg-[#E5D8C3] border border-[#DFD2BC] flex items-center justify-center text-[#18221D] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <span className="text-[14px] font-semibold text-[#18221D] block">
                        Children (5-17)
                      </span>
                      <span className="text-[11px] text-[#6E6659]">
                        {formatINR(childUnitPrice)} per child (50% off)
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          updateDraftBooking({
                            children: Math.max(0, draftBooking.children - 1),
                          })
                        }
                        aria-label="Decrease children"
                        className="w-8 h-8 rounded-lg bg-[#F3ECE0] hover:bg-[#E5D8C3] border border-[#DFD2BC] flex items-center justify-center text-[#18221D] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center text-[15px] font-bold text-[#18221D]">
                        {draftBooking.children}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraftBooking({
                            children: Math.min(10, draftBooking.children + 1),
                          })
                        }
                        aria-label="Increase children"
                        className="w-8 h-8 rounded-lg bg-[#F3ECE0] hover:bg-[#E5D8C3] border border-[#DFD2BC] flex items-center justify-center text-[#18221D] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lead Traveler & Hotel Pickup Details */}
              <div className="mt-6">
                <h4 className="font-serif-display text-[20px] text-[#18221D] mb-3">
                  Guest &amp; Pickup Details
                </h4>
                <div className="space-y-2.5">
                  <div className="flex items-center bg-white rounded-xl px-3.5 py-2.5 border border-[#E5DEC9]">
                    <User className="w-4 h-4 text-[#8C6D3F] mr-2.5 shrink-0" />
                    <input
                      type="text"
                      value={draftBooking.guestName}
                      onChange={(e) =>
                        updateDraftBooking({ guestName: e.target.value })
                      }
                      placeholder="Lead Traveler Full Name"
                      className="w-full bg-transparent text-xs sm:text-sm text-[#18221D] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="flex items-center bg-white rounded-xl px-3.5 py-2.5 border border-[#E5DEC9]">
                      <Mail className="w-4 h-4 text-[#8C6D3F] mr-2 shrink-0" />
                      <input
                        type="email"
                        value={draftBooking.guestEmail}
                        onChange={(e) =>
                          updateDraftBooking({ guestEmail: e.target.value })
                        }
                        placeholder="Email for E-Ticket"
                        className="w-full bg-transparent text-xs text-[#18221D] focus:outline-none min-w-0"
                      />
                    </div>
                    <div className="flex items-center bg-white rounded-xl px-3.5 py-2.5 border border-[#E5DEC9]">
                      <Phone className="w-4 h-4 text-[#8C6D3F] mr-2 shrink-0" />
                      <input
                        type="tel"
                        value={draftBooking.guestPhone}
                        onChange={(e) =>
                          updateDraftBooking({ guestPhone: e.target.value })
                        }
                        placeholder="WhatsApp / Mobile"
                        className="w-full bg-transparent text-xs text-[#18221D] focus:outline-none min-w-0"
                      />
                    </div>
                  </div>
                  <div className="flex items-center bg-white rounded-xl px-3.5 py-2.5 border border-[#E5DEC9]">
                    <Building2 className="w-4 h-4 text-[#8C6D3F] mr-2.5 shrink-0" />
                    <input
                      type="text"
                      value={draftBooking.pickupHotel}
                      onChange={(e) =>
                        updateDraftBooking({ pickupHotel: e.target.value })
                      }
                      placeholder={`Pickup Hotel in ${currentExp.cityName}`}
                      className="w-full bg-transparent text-xs sm:text-sm text-[#18221D] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMN 3: Payment Details (Cols 9-12) */}
            <div className="lg:col-span-4 flex flex-col">
              <h3 className="font-serif-display text-[22px] sm:text-[26px] text-[#18221D] pb-3 border-b border-[#E6DEC8]">
                Payment Details
              </h3>

              {/* 4 Payment Method Options */}
              <div className="mt-5 space-y-2.5">
                {PAYMENT_METHODS.map((method) => {
                  const IconComp = method.icon;
                  const isSelected = paymentMethod === method.id;
                  return (
                    <div
                      key={method.id}
                      className={`rounded-xl border transition-all overflow-hidden ${
                        isSelected
                          ? "bg-[#FFFDF9] border-[#12391D] ring-2 ring-[#12391D]/15 shadow-xs"
                          : "bg-[#FFFDF9]/80 hover:bg-[#FFFDF9] border-[#E6DEC8]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className="w-full flex items-center justify-between p-3.5 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-7 h-7 rounded-lg ${method.badgeBg} text-white flex items-center justify-center shrink-0`}
                          >
                            <IconComp className="w-4 h-4" />
                          </span>
                          <span className="text-[14px] font-semibold text-[#18221D]">
                            {method.label}
                          </span>
                        </div>

                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected
                              ? "border-[#12391D] bg-[#12391D]"
                              : "border-[#C5B9A5]"
                          }`}
                        >
                          {isSelected && (
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </span>
                      </button>

                      {/* Interactive Payment Fields for Active Method */}
                      {isSelected &&
                        (method.id === "card" || method.id === "intl") && (
                          <div className="px-3.5 pb-3.5 pt-1 border-t border-[#EFE7D8] space-y-2">
                            <input
                              type="text"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              placeholder="Card Number"
                              className="w-full px-3 py-2 rounded-lg bg-[#FBF9F2] border border-[#E5DEC9] text-xs font-mono text-[#18221D] focus:outline-none"
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value)}
                                placeholder="MM/YY"
                                className="w-full px-3 py-2 rounded-lg bg-[#FBF9F2] border border-[#E5DEC9] text-xs font-mono text-[#18221D] focus:outline-none"
                              />
                              <input
                                type="password"
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value)}
                                placeholder="CVV"
                                maxLength={4}
                                className="w-full px-3 py-2 rounded-lg bg-[#FBF9F2] border border-[#E5DEC9] text-xs font-mono text-[#18221D] focus:outline-none"
                              />
                            </div>
                          </div>
                        )}

                      {isSelected && method.id === "upi" && (
                        <div className="px-3.5 pb-3.5 pt-1 border-t border-[#EFE7D8]">
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="Enter UPI ID (e.g. name@okicici)"
                            className="w-full px-3 py-2 rounded-lg bg-[#FBF9F2] border border-[#E5DEC9] text-xs text-[#18221D] focus:outline-none"
                          />
                        </div>
                      )}

                      {isSelected && method.id === "paypal" && (
                        <div className="px-3.5 pb-3 pt-1 border-t border-[#EFE7D8] text-[11px] text-[#5C564B]">
                          Fast checkout connected with{" "}
                          <strong>{draftBooking.guestEmail}</strong>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Terms & Conditions Checkbox */}
              <label className="mt-5 flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => {
                    setAgreedTerms(e.target.checked);
                    if (e.target.checked) setFormError("");
                  }}
                  className="w-4 h-4 rounded accent-[#12391D] cursor-pointer"
                />
                <span className="text-[13px] text-[#3A352E]">
                  I agree to the{" "}
                  <span className="underline font-medium text-[#18221D]">
                    Terms &amp; Conditions
                  </span>
                </span>
              </label>

              {formError && (
                <p className="mt-2 text-xs text-red-700 font-medium">
                  {formError}
                </p>
              )}

              {/* Primary Pay CTA Button */}
              <button
                type="button"
                onClick={handlePayClick}
                disabled={isProcessing}
                className="mt-5 w-full py-4 px-6 rounded-full bg-[#12391D] hover:bg-[#194735] active:scale-[0.99] text-[#FBF9F2] font-semibold text-[16px] shadow-lg hover:shadow-xl flex items-center justify-center gap-2.5 transition-all cursor-pointer disabled:opacity-60"
              >
                <Lock className="w-4 h-4 text-[#E5B869]" />
                <span>
                  {isProcessing
                    ? "Confirming Reservation..."
                    : `Pay ${formatINR(grandTotal)}`}
                </span>
              </button>

              {/* Bottom 3 Trust Badges */}
              <div className="mt-6 pt-5 border-t border-[#E6DEC8] grid grid-cols-3 gap-2 text-center">
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#8C6D3F]" />
                  <span className="text-[11px] font-medium text-[#5C564B]">
                    Secure Payment
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-[#8C6D3F]" />
                  <span className="text-[11px] font-medium text-[#5C564B]">
                    Instant Confirmation
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Headphones className="w-4 h-4 text-[#8C6D3F]" />
                  <span className="text-[11px] font-medium text-[#5C564B]">
                    24/7 Support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
