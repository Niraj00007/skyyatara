"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  CheckCircle2,
  MapPin,
  Calendar,
  Users,
  Download,
  ArrowRight,
  Search,
  Sparkles,
  ShoppingBag,
} from "lucide-react";
import {
  CITIES_DATA,
  getAllMonuments,
  getAllExperiences,
} from "@/data/travelData";
import { useTravel } from "@/context/TravelContext";
import EnquiryModal from "./EnquiryModal";

export function GlobalModals() {
  const router = useRouter();
  const {
    confirmedBookings,
    updateDraftBooking,
    searchModalOpen,
    setSearchModalOpen,
    bookingsDrawerOpen,
    setBookingsDrawerOpen,
    voucherModalBooking,
    setVoucherModalBooking,
    videoModal,
    closeVideoModal,
    downloadItinerary,
    enquiryModal,
    closeEnquiryModal,
  } = useTravel();

  return (
    <>
      <EnquiryModal
        isOpen={enquiryModal.isOpen}
        onClose={closeEnquiryModal}
        preselectedDestination={enquiryModal.destination}
        preselectedPackage={enquiryModal.package}
        duration={enquiryModal.duration}
      />

      <VideoFilmModal
        isOpen={videoModal.open}
        title={videoModal.title}
        subtitle={videoModal.subtitle}
        heroImage={videoModal.heroImage}
        onClose={closeVideoModal}
        onBookNow={() => {
          closeVideoModal();
          router.push("/booking");
        }}
      />

      <BookingVoucherModal
        isOpen={Boolean(voucherModalBooking)}
        booking={voucherModalBooking}
        onClose={() => setVoucherModalBooking(null)}
        onDownloadItinerary={() => {
          if (voucherModalBooking) downloadItinerary(voucherModalBooking);
        }}
      />

      <BookingsDrawerModal
        isOpen={bookingsDrawerOpen}
        onClose={() => setBookingsDrawerOpen(false)}
        bookings={confirmedBookings}
        onInspectVoucher={(b) => {
          setBookingsDrawerOpen(false);
          setVoucherModalBooking(b);
        }}
        onNewBooking={() => {
          setBookingsDrawerOpen(false);
          router.push("/booking");
        }}
      />

      <SearchCommandModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectCity={(cityId) => {
          setSearchModalOpen(false);
          router.push(`/destinations/${cityId}`);
        }}
        onSelectMonument={(monumentId) => {
          setSearchModalOpen(false);
          router.push(`/monuments/${monumentId}`);
        }}
        onSelectExperience={(expId) => {
          setSearchModalOpen(false);
          updateDraftBooking({ experienceId: expId });
          router.push(`/booking?experience=${expId}`);
        }}
      />
    </>
  );
}

interface VideoModalProps {
  isOpen: boolean;
  title: string;
  subtitle: string;
  heroImage: string;
  onClose: () => void;
  onBookNow: () => void;
}

export function VideoFilmModal({
  isOpen,
  title,
  subtitle,
  heroImage,
  onClose,
  onBookNow,
}: VideoModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(18);
  const [activeChapter, setActiveChapter] = useState(0);

  const chapters = [
    {
      time: "0:00",
      label: "Golden Sunrise Over the Coast",
      img: heroImage || "/images/hero-globe-india.jpg",
    },
    {
      time: "0:28",
      label: "Historic Forts & Coastal Lookouts",
      img: "/travel/goa.jpg",
    },
    {
      time: "0:54",
      label: "Heritage Shrines & Sacred Temples",
      img: "/travel/kedarnath.jpg",
    },
    {
      time: "1:15",
      label: "Emerald Backwaters & Evening Cruises",
      img: "/images/city-kerala.jpg",
    },
  ];

  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const timer = setInterval(() => {
      setProgress((p) => {
        const next = p >= 100 ? 0 : p + 1;
        setActiveChapter(Math.min(3, Math.floor(next / 26)));
        return next;
      });
    }, 350);
    return () => clearInterval(timer);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-4xl rounded-3xl bg-[#141C18] border border-[#BD963D]/40 text-[#FBF9F2] overflow-hidden shadow-2xl">
        {/* Top Bar */}
        <div className="px-5 sm:px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="min-w-0 pr-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#E5B869]">
              VOYAGES Original Heritage Film (4K UHD)
            </span>
            <h3 className="font-serif-display text-lg sm:text-xl text-white truncate">
              {title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Frame */}
        <div className="relative h-[280px] sm:h-[400px] w-full overflow-hidden bg-black">
          <img
            src={chapters[activeChapter]?.img || heroImage}
            alt={title}
            className="w-full h-full object-cover transition-all duration-1000 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

          {/* Subtitle Caption Overlay */}
          <div className="absolute bottom-14 left-4 right-4 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#BD963D] text-white text-xs font-semibold mb-1.5">
                Scene 0{activeChapter + 1}: {chapters[activeChapter]?.label}
              </span>
              <p className="text-xs sm:text-sm text-white/90 max-w-xl line-clamp-2">
                {subtitle}
              </p>
            </div>

            <button
              onClick={onBookNow}
              className="self-start sm:self-auto px-5 py-2 rounded-full bg-[#BD963D] hover:bg-[#B27E35] text-white text-xs font-semibold shadow-lg transition-all cursor-pointer shrink-0"
            >
              Book This Journey →
            </button>
          </div>

          {/* Player Controls Bar */}
          <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 py-3 bg-black/75 backdrop-blur-md flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setIsPlaying((p) => !p)}
              className="w-8 h-8 rounded-full bg-white text-[#18221D] flex items-center justify-center cursor-pointer shrink-0"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </button>

            <div className="flex-1 h-1.5 bg-white/25 rounded-full overflow-hidden cursor-pointer">
              <div
                className="h-full bg-[#E5B869] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="text-xs font-mono text-white/80 shrink-0">
              0:{String(Math.floor((progress / 100) * 92)).padStart(2, "0")} / 1:32
            </span>

            <button
              onClick={() => setIsMuted((m) => !m)}
              className="text-white/80 hover:text-white cursor-pointer shrink-0"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Chapter Strip */}
        <div className="p-3 sm:p-4 bg-[#1B2520] grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {chapters.map((ch, idx) => (
            <button
              key={ch.label}
              onClick={() => {
                setActiveChapter(idx);
                setProgress(idx * 25 + 5);
              }}
              className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                activeChapter === idx
                  ? "bg-[#12391D] border-[#BD963D]"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <img
                src={ch.img}
                alt={ch.label}
                className="w-10 h-10 rounded-lg object-cover shrink-0"
              />
              <div className="min-w-0">
                <span className="block text-[10px] text-[#E5B869] font-mono">
                  {ch.time}
                </span>
                <span className="block text-xs font-medium text-white truncate">
                  {ch.label}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BookingVoucherModal({
  isOpen,
  booking,
  onClose,
  onDownloadItinerary,
}: {
  isOpen: boolean;
  booking: import("@/context/TravelContext").ConfirmedBooking | null;
  onClose: () => void;
  onDownloadItinerary: () => void;
}) {
  if (!isOpen || !booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#FBF9F2] border border-[#DFC9A6] shadow-2xl overflow-hidden text-[#18221D]">
        <div className="bg-[#12391D] text-[#FBF9F2] px-5 sm:px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-6 h-6 text-[#E5B869] shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#E5B869] font-semibold">
                Official VOYAGES E-Voucher • Paid ({booking.formattedTotal})
              </p>
              <h3 className="font-serif-display text-xl sm:text-2xl">
                {booking.experienceTitle}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-5 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white border border-[#E6DEC8]">
            <div>
              <span className="text-xs text-[#6E6659]">Booking Reference</span>
              <p className="text-sm font-bold text-[#12391D] mt-0.5">
                {booking.bookingId}
              </p>
            </div>
            <div>
              <span className="text-xs text-[#6E6659] flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#BD963D]" /> Travel Date
              </span>
              <p className="text-sm font-bold text-[#18221D] mt-0.5">
                {booking.date}
              </p>
            </div>
            <div>
              <span className="text-xs text-[#6E6659] flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#BD963D]" /> Guests
              </span>
              <p className="text-sm font-bold text-[#18221D] mt-0.5">
                {booking.adults} Adult{booking.adults > 1 ? "s" : ""}
                {booking.children > 0 ? `, ${booking.children} Children` : ""}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-white border border-[#E6DEC8] text-xs">
            <div>
              <span className="text-[#6E6659] block">Lead Traveler</span>
              <span className="font-bold text-[#18221D] text-sm">
                {booking.guestName}
              </span>
              <span className="text-[#5C564B] block mt-0.5">
                {booking.guestEmail} • {booking.guestPhone}
              </span>
            </div>
            <div>
              <span className="text-[#6E6659] block">Chauffeur Pickup Location</span>
              <span className="font-bold text-[#18221D] text-sm">
                {booking.pickupHotel}
              </span>
              <span className="text-[#2B6E46] font-semibold block mt-0.5">
                ✓ Confirmed via {booking.paymentMethod}
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-serif-display text-lg font-semibold text-[#18221D] mb-2.5">
              Your booking details
            </h4>
            <p>{booking.experienceTitle} · {booking.cityName}</p>
            <p>{booking.date} · Pickup: {booking.pickupHotel}</p>
            <ul className="mt-3 list-disc pl-5">{booking.inclusions.map(item => <li key={item}>{item}</li>)}</ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E6DEC8]">
            <div className="text-xs text-[#5C564B] flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#BD963D]" />
              <span>24/7 Concierge Desk: +91 78369 20936</span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                onClick={onDownloadItinerary}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#12391D] hover:bg-[#194735] text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#E5B869]" />
                Download Itinerary
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-full bg-[#EAE0CE] hover:bg-[#DFD2BC] text-[#18221D] text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookingsDrawerModal({
  isOpen,
  onClose,
  bookings,
  onInspectVoucher,
  onNewBooking,
}: {
  isOpen: boolean;
  onClose: () => void;
  bookings: import("@/context/TravelContext").ConfirmedBooking[];
  onInspectVoucher: (b: import("@/context/TravelContext").ConfirmedBooking) => void;
  onNewBooking: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md h-full bg-[#FBF9F2] border-l border-[#E6DEC8] p-6 flex flex-col justify-between shadow-2xl">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#E6DEC8]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#12391D]" />
              <h3 className="font-serif-display text-2xl text-[#18221D]">
                My Confirmed Trips
              </h3>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#EAE0CE] flex items-center justify-center text-[#18221D] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-5 space-y-3 overflow-y-auto max-h-[72vh]">
            {bookings.map((b) => (
              <div
                key={b.bookingId}
                className="p-4 rounded-2xl bg-white border border-[#E6DEC8] shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#2B6E46]/15 text-[#2B6E46] text-[11px] font-bold">
                    ✓ Confirmed • {b.bookingId}
                  </span>
                  <span className="text-sm font-bold text-[#12391D]">
                    {b.formattedTotal}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src={b.image}
                    alt={b.experienceTitle}
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#18221D]">
                      {b.experienceTitle}
                    </p>
                    <p className="text-xs text-[#6E6659]">
                      {b.date} • {b.adults} Adult{b.adults > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onInspectVoucher(b)}
                  className="w-full py-2 rounded-xl bg-[#F3ECE0] hover:bg-[#12391D] text-[#18221D] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  View E-Voucher &amp; Itinerary
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onNewBooking}
          className="w-full py-3.5 rounded-full bg-[#12391D] hover:bg-[#194735] text-white text-sm font-semibold cursor-pointer"
        >
          + Plan Another Journey
        </button>
      </div>
    </div>
  );
}

export function SearchCommandModal({
  isOpen,
  onClose,
  onSelectCity,
  onSelectMonument,
  onSelectExperience,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSelectCity: (cityId: string) => void;
  onSelectMonument: (monumentId: string) => void;
  onSelectExperience: (expId: string) => void;
}) {
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const cities = Object.values(CITIES_DATA).filter(
    (c) =>
      !query.trim() ||
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.tagline.toLowerCase().includes(query.toLowerCase())
  );

  const monuments = getAllMonuments().filter(
    (m) =>
      !query.trim() ||
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.shortDesc.toLowerCase().includes(query.toLowerCase())
  );

  const experiences = getAllExperiences().filter(
    (e) =>
      !query.trim() ||
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.cityName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 p-3 sm:p-4 bg-black/55 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-3xl bg-[#FBF9F2] border border-[#E6DEC8] shadow-2xl overflow-hidden p-5 sm:p-6">
        <div className="flex items-center gap-3 pb-4 border-b border-[#E6DEC8]">
          <Search className="w-5 h-5 text-[#BD963D] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destinations (Goa, Char Dham, Kerala), sightseeing, or tours..."
            className="w-full bg-transparent text-sm sm:text-base text-[#18221D] placeholder:text-[#8E8577] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#EAE0CE] flex items-center justify-center text-[#18221D] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-5 max-h-[65vh] overflow-y-auto pr-1">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F] mb-2">
              Destinations ({cities.length})
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {cities.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onSelectCity(c.id)}
                  className="p-2 rounded-xl bg-white hover:bg-[#12391D] text-[#18221D] hover:text-white border border-[#E6DEC8] text-left transition-colors cursor-pointer flex items-center gap-2"
                >
                  <img
                    src={c.avatarImage}
                    alt={c.name}
                    className="w-8 h-8 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{c.name}</p>
                    <p className="text-[10px] opacity-75 truncate">{c.state}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F] mb-2">
              Iconic Monuments ({monuments.length})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {monuments.slice(0, 6).map((m) => (
                <button
                  key={m.id}
                  onClick={() => onSelectMonument(m.id)}
                  className="p-2.5 rounded-xl bg-white hover:bg-[#F3ECE0] border border-[#E6DEC8] text-left flex items-center justify-between cursor-pointer"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-bold text-[#18221D] truncate">
                      {m.name}
                    </p>
                    <p className="text-[11px] text-[#6E6659] truncate">
                      {m.shortDesc}
                    </p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#BD963D] shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D3F] mb-2">
              Curated Experiences ({experiences.length})
            </p>
            <div className="space-y-2">
              {experiences.slice(0, 5).map((exp) => (
                <button
                  key={exp.id}
                  onClick={() => onSelectExperience(exp.id)}
                  className="w-full p-2.5 rounded-xl bg-white hover:bg-[#F3ECE0] border border-[#E6DEC8] text-left flex items-center justify-between cursor-pointer"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-bold text-[#18221D] truncate">
                      {exp.title}
                    </p>
                    <p className="text-[11px] text-[#6E6659] truncate">
                      {exp.cityName} • {exp.subtitle} • {exp.duration}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#12391D] shrink-0">
                    {exp.formattedPrice} →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
