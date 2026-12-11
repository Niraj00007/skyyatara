import React from "react";
import SkyYatraaLogo from "./SkyYatraaLogo";

export function VoyagesLogo({ className = "", variant = "dark" }: { className?: string; variant?: "dark" | "light" }) {
  return <SkyYatraaLogo className={className} variant={variant} />;
}

export function CategoryIcon({
  id,
  className = "w-6 h-6",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "monuments":
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M14 4C14 4 10 8 10 11.5C10 13.5 11.5 15 14 15C16.5 15 18 13.5 18 11.5C18 8 14 4 14 4Z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 2V4" strokeLinecap="round" />
          <path d="M8 15H20V23H8V15Z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 11V23M24 11V23" strokeLinecap="round" />
          <path d="M3 23H25" strokeLinecap="round" />
          <path d="M12 23V19C12 17.9 12.9 17 14 17C15.1 17 16 17.9 16 19V23" strokeLinecap="round" />
        </svg>
      );
    case "culture":
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M14 5C16.5 8 17 11.5 14 14C11 11.5 11.5 8 14 5Z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 14C17.5 11.5 21 12 22 15.5C19 17.5 16.5 16.5 14 14Z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 14C10.5 11.5 7 12 6 15.5C9 17.5 11.5 16.5 14 14Z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 19.5C10 21.5 18 21.5 20 19.5" strokeLinecap="round" />
          <path d="M10 22.5H18" strokeLinecap="round" />
        </svg>
      );
    case "nature":
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 21L11 10L16 17L19.5 12.5L24 21H4Z" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="8" r="2.5" />
          <path d="M3 23.5C7 22.5 11 24.5 15 23.5C19 22.5 22 23.5 25 23" strokeLinecap="round" />
        </svg>
      );
    case "adventure":
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="14" cy="14" r="9.5" />
          <polygon points="11.5,16.5 13,11.5 18,10 16.5,15" strokeLinejoin="round" />
          <path d="M14 4.5V6.5M14 21.5V23.5M4.5 14H6.5M21.5 14H23.5" strokeLinecap="round" />
        </svg>
      );
    case "food":
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M5 14H23C23 19 19 22.5 14 22.5C9 22.5 5 19 5 14Z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 24H19" strokeLinecap="round" />
          <path d="M10 10C10 8.5 11.5 8 11.5 6.5" strokeLinecap="round" />
          <path d="M14 10.5C14 9 15.5 8.5 15.5 7" strokeLinecap="round" />
          <path d="M18 10C18 8.5 19.5 8 19.5 6.5" strokeLinecap="round" />
        </svg>
      );
    case "spirituality":
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="14" cy="8" r="2.2" />
          <path d="M9 21C9 17.5 11.2 15.5 14 15.5C16.8 15.5 19 17.5 19 21" strokeLinecap="round" />
          <path d="M7 22.5C9.5 20.5 18.5 20.5 21 22.5" strokeLinecap="round" />
          <path d="M14 11.5V15.5" strokeLinecap="round" />
          <path d="M10 14.5L14 12.5L18 14.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function HighlightPillarIcon({
  type,
  className = "w-5 h-5",
}: {
  type: "founded" | "knownFor" | "language" | "duration";
  className?: string;
}) {
  switch (type) {
    case "founded":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M3 21H21" strokeLinecap="round" />
          <path d="M5 21V10L12 5L19 10V21" strokeLinejoin="round" />
          <path d="M9 21V14H15V21" strokeLinejoin="round" />
          <path d="M9 10H15" strokeLinecap="round" />
        </svg>
      );
    case "knownFor":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M4 17L6 8L10.5 12L12 6L13.5 12L18 8L20 17H4Z" strokeLinejoin="round" />
          <path d="M4 20H20" strokeLinecap="round" />
        </svg>
      );
    case "language":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M4 6H14M9 4V6M6.5 6C6.5 10.5 9.5 13.5 13 15" strokeLinecap="round" />
          <path d="M11.5 6C11.5 9.5 8.5 13 5 15" strokeLinecap="round" />
          <path d="M13 19L16.5 11L20 19" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14.2 16.5H18.8" strokeLinecap="round" />
        </svg>
      );
    case "duration":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="5" width="18" height="16" rx="2.5" />
          <path d="M8 3V7M16 3V7M3 10H21" strokeLinecap="round" />
          <circle cx="12" cy="15.5" r="2.5" />
        </svg>
      );
  }
}
