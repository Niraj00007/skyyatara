import Image from "next/image";

interface LogoProps {
  className?: string;
  variant?: "dark" | "light";
  showTagline?: boolean;
}

export default function SkyYatraaLogo({ className = "", variant = "dark" }: LogoProps) {
  return <Image src="/brand/skyyatra.png" alt="Skyyatra Holidays"
    width={1300} height={437} sizes="(max-width: 640px) 104px, 168px"
    className={`brand-wordmark ${variant === "light" ? "brand-wordmark-light" : ""} ${className}`} />;
}

export function SkyYatraaIcon({ size = 32 }: { size?: number }) {
  return <Image src="/brand/globe.png" alt="" width={size} height={size} />;
}
