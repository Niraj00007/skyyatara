"use client";

import React, { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BookingSection from "@/components/BookingSection";
import { useTravel } from "@/context/TravelContext";

function BookingPageContent() {
  const searchParams = useSearchParams();
  const { updateDraftBooking } = useTravel();

  useEffect(() => {
    const expParam = searchParams.get("experience");
    if (expParam) {
      updateDraftBooking({ experienceId: expParam });
    }
  }, [searchParams, updateDraftBooking]);

  return (
    <main className="flex-1 bg-[#FBF9F2] pb-12">
      <BookingSection />
    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FBF9F2]" />}>
      <BookingPageContent />
    </Suspense>
  );
}
