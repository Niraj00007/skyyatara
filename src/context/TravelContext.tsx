"use client";

import React, { createContext, useContext, useState } from "react";
import { getExperienceById, CITIES_DATA } from "@/data/travelData";

export interface ConfirmedBooking {
  bookingId: string;
  experienceId: string;
  experienceTitle: string;
  bookingSubtitle: string;
  cityId: string;
  cityName: string;
  date: string;
  adults: number;
  children: number;
  unitPrice: number;
  totalPrice: number;
  formattedTotal: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  pickupHotel: string;
  paymentMethod: string;
  inclusions: string[];
  image: string;
  createdAt: string;
}

export interface DraftBookingState {
  experienceId: string;
  day: number;
  monthYear: string;
  adults: number;
  children: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  pickupHotel: string;
}

interface VideoModalState {
  open: boolean;
  title: string;
  subtitle: string;
  heroImage: string;
}

export interface EnquiryModalContextState {
  isOpen: boolean;
  destination: string;
  package: string;
  duration: string;
}

interface TravelContextType {
  draftBooking: DraftBookingState;
  updateDraftBooking: (partial: Partial<DraftBookingState>) => void;
  confirmedBookings: ConfirmedBooking[];
  latestBooking: ConfirmedBooking;
  createBooking: (paymentMethodLabel: string) => ConfirmedBooking;
  searchModalOpen: boolean;
  setSearchModalOpen: (open: boolean) => void;
  bookingsDrawerOpen: boolean;
  setBookingsDrawerOpen: (open: boolean) => void;
  voucherModalBooking: ConfirmedBooking | null;
  setVoucherModalBooking: (booking: ConfirmedBooking | null) => void;
  videoModal: VideoModalState;
  openVideoModal: (title: string, subtitle: string, heroImage?: string) => void;
  closeVideoModal: () => void;
  downloadItinerary: (booking?: ConfirmedBooking) => void;
  enquiryModal: EnquiryModalContextState;
  openEnquiryModal: (params?: { destination?: string; package?: string; duration?: string }) => void;
  closeEnquiryModal: () => void;
}

const DEFAULT_BOOKING: ConfirmedBooking = {
  bookingId: "SKYYTR2026GOA1",
  experienceId: "goa-couple-package",
  experienceTitle: "Goa Couple Package",
  bookingSubtitle: "North & South Goa • Sunset Cruise • Beachfront Resort",
  cityId: "goa",
  cityName: "Goa",
  date: "14 Nov 2026",
  adults: 2,
  children: 0,
  unitPrice: 20000,
  totalPrice: 20000,
  formattedTotal: "₹20,000",
  guestName: "Aarav Sharma",
  guestEmail: "aarav.sharma@example.com",
  guestPhone: "+91 98290 12345",
  pickupHotel: "Taj Fort Aguada Resort, Candolim, Goa",
  paymentMethod: "Credit / Debit Card",
  inclusions: [
    "3 Nights Hotel",
    "North Goa Sightseeing",
    "South Goa Sightseeing",
    "Dinner Cruise",
    "Buffet Breakfast",
    "AC Transportation",
  ],
  image: "/travel/goa.jpg",
  createdAt: "2026-10-24",
};

const TravelContext = createContext<TravelContextType | undefined>(undefined);

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function TravelProvider({ children }: { children: React.ReactNode }) {
  const [draftBooking, setDraftBooking] = useState<DraftBookingState>({
    experienceId: "goa-couple-package",
    day: 14,
    monthYear: "November 2026",
    adults: 2,
    children: 0,
    guestName: "Aarav Sharma",
    guestEmail: "contact@skyyatraa.com",
    guestPhone: "+91 98290 12345",
    pickupHotel: "Taj Fort Aguada Resort, Candolim, Goa",
  });

  const [confirmedBookings, setConfirmedBookings] = useState<ConfirmedBooking[]>(() => {
    if (typeof window === "undefined") return [DEFAULT_BOOKING];
    try {
      const savedBookings = localStorage.getItem("skyyatraa_bookings_v1");
      return savedBookings ? JSON.parse(savedBookings) : [DEFAULT_BOOKING];
    } catch {
      return [DEFAULT_BOOKING];
    }
  });

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false);
  const [voucherModalBooking, setVoucherModalBooking] =
    useState<ConfirmedBooking | null>(null);
  const [videoModal, setVideoModal] = useState<VideoModalState>({
    open: false,
    title: "",
    subtitle: "",
    heroImage: "/images/hero-globe-india.jpg",
  });

  const [enquiryModal, setEnquiryModal] = useState<EnquiryModalContextState>({
    isOpen: false,
    destination: "Goa",
    package: "Goa Couple Package",
    duration: "3 Nights / 4 Days",
  });

  const openEnquiryModal = (params?: { destination?: string; package?: string; duration?: string }) => {
    setEnquiryModal({
      isOpen: true,
      destination: params?.destination || "Goa",
      package: params?.package || "Goa Couple Package",
      duration: params?.duration || "3 Nights / 4 Days",
    });
  };

  const closeEnquiryModal = () => {
    setEnquiryModal((prev) => ({ ...prev, isOpen: false }));
  };

  const updateDraftBooking = (partial: Partial<DraftBookingState>) => {
    setDraftBooking((prev) => ({ ...prev, ...partial }));
  };

  const createBooking = (paymentMethodLabel: string): ConfirmedBooking => {
    const exp = getExperienceById(draftBooking.experienceId);
    const cityObj = CITIES_DATA[exp.cityId] || CITIES_DATA.goa;
    const shortMonth = draftBooking.monthYear.split(" ")[0].slice(0, 3);
    const yearStr = draftBooking.monthYear.split(" ")[1] || "2026";
    const formattedDate = `${draftBooking.day} ${shortMonth} ${yearStr}`;

    const adultTotal = exp.price * draftBooking.adults;
    const childTotal = Math.round(exp.price * 0.5) * draftBooking.children;
    const totalPrice = adultTotal + childTotal;

    const cityCode = exp.cityName.slice(0, 3).toUpperCase();
    const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const bookingId =
      exp.id === "goa-couple-package" &&
      draftBooking.day === 14 &&
      draftBooking.adults === 2 &&
      draftBooking.children === 0
        ? "SKYYTR2026GOA1"
        : `SKYYTR${cityCode}2026${randomSuffix}`;

    const newBooking: ConfirmedBooking = {
      bookingId,
      experienceId: exp.id,
      experienceTitle: exp.title,
      bookingSubtitle: exp.bookingSubtitle,
      cityId: cityObj.id,
      cityName: cityObj.name,
      date: formattedDate,
      adults: draftBooking.adults,
      children: draftBooking.children,
      unitPrice: exp.price,
      totalPrice,
      formattedTotal: formatINR(totalPrice),
      guestName: draftBooking.guestName || "Guest Traveler",
      guestEmail: draftBooking.guestEmail || "guest@voyagesindia.com",
      guestPhone: draftBooking.guestPhone || "+91 98290 00000",
      pickupHotel:
        draftBooking.pickupHotel || `Central Heritage Hotel, ${cityObj.name}`,
      paymentMethod: paymentMethodLabel,
      inclusions: exp.inclusions,
      image: exp.image,
      createdAt: new Date().toISOString().split("T")[0],
    };

    setConfirmedBookings((prev) => {
      const next = [newBooking, ...prev];
      try {
        localStorage.setItem("voyages_bookings_v2", JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });

    return newBooking;
  };

  const openVideoModal = (
    title: string,
    subtitle: string,
    heroImage = "/images/hero-globe-india.jpg"
  ) => {
    setVideoModal({ open: true, title, subtitle, heroImage });
  };

  const closeVideoModal = () => {
    setVideoModal((prev) => ({ ...prev, open: false }));
  };

  const downloadItinerary = (booking?: ConfirmedBooking) => {
    const b = booking || confirmedBookings[0] || DEFAULT_BOOKING;
    const travelersStr =
      b.children > 0
        ? `${b.adults} Adult(s), ${b.children} Child(ren)`
        : `${b.adults} Adult(s)`;

    const content = `============================================================
SKYYATRA HOLIDAYS
TRIP SUMMARY
============================================================

Booking ID       : ${b.bookingId}
Status           : CONFIRMED & PAID
Experience       : ${b.experienceTitle} (${b.bookingSubtitle})
Destination      : ${b.cityName}, India
Travel Date      : ${b.date}
Travelers        : ${travelersStr}
Lead Traveler    : ${b.guestName} (${b.guestEmail} | ${b.guestPhone})
Hotel Pickup     : ${b.pickupHotel}
Payment Method   : ${b.paymentMethod}
Amount Paid      : ${b.formattedTotal}

------------------------------------------------------------
PACKAGE INCLUSIONS
------------------------------------------------------------
${b.inclusions.map((inc) => `✓ ${inc}`).join("\n")}

------------------------------------------------------------
Skyyatra Holidays · Travel enquiries
+91 78369 20936 · enquery@skyyatraholidays.com
`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Skyyatra-Itinerary-${b.bookingId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const latestBooking = confirmedBookings[0] || DEFAULT_BOOKING;

  return (
    <TravelContext.Provider
      value={{
        draftBooking,
        updateDraftBooking,
        confirmedBookings,
        latestBooking,
        createBooking,
        searchModalOpen,
        setSearchModalOpen,
        bookingsDrawerOpen,
        setBookingsDrawerOpen,
        voucherModalBooking,
        setVoucherModalBooking,
        videoModal,
        openVideoModal,
        closeVideoModal,
        downloadItinerary,
        enquiryModal,
        openEnquiryModal,
        closeEnquiryModal,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const ctx = useContext(TravelContext);
  if (!ctx) {
    throw new Error("useTravel must be used within a TravelProvider");
  }
  return ctx;
}
