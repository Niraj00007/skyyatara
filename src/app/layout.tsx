import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { TravelProvider } from "@/context/TravelContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GlobalModals } from "@/components/InteractiveModals";
import "./globals.css";
import s from "./skyyatra.module.css";
import { callNumber, whatsapp } from "./contact";

const serif = localFont({
  src: [
    { path: "./fonts/playfair.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/playfair-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});
const sans = localFont({
  src: "./fonts/jakarta.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});
const brand = "Skyyatra Holidays";
const description = "Explore Goa couple holidays, Kerala backwaters and Himalayan pilgrimages. Compare itineraries and enquire with Skyyatra Holidays.";
export const viewport: Viewport = {width:"device-width", initialScale:1, themeColor:"#103b29"};
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://skyyatraholidays.com"),
  title: { default: brand + " | India Tour Packages", template: "%s | " + brand },
  description, category:"travel",
  openGraph: {siteName:brand, title:brand, description, type:"website", locale:"en_IN", images:["/brand/skyyatra.png"]},
  twitter: {card:"summary_large_image", title:brand, description, images:["/brand/skyyatra.png"]}
};

function ContactIcon({ chat = false }: { chat?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
    {chat && <path d="M21.5 11.7a9.4 9.4 0 0 1-14 8.3L2 21.5l1.5-5.3A9.4 9.4 0 1 1 21.5 11.7Z"/>}
    <path transform={chat ? "translate(5 5) scale(.58)" : undefined} d="M5 3h3l2 5-2.5 2a14 14 0 0 0 6.5 6.5l2-2.5 5 2v3c0 1.2-1 2-2.2 2C10.5 20.8 3.2 13.5 3 5.2 3 4 3.8 3 5 3Z"/>
  </svg>;
}

export default function RootLayout({children}: Readonly<{children:ReactNode}>) {
  return <html lang="en" className={serif.variable + " " + sans.variable}>
    <body className="min-h-screen flex flex-col antialiased">
      <TravelProvider>
        <Navbar/>
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer/>
    <nav className={s.dock} aria-label="Contact Skyyatra Holidays">
      <a aria-label="Call Skyyatra Holidays" href={"tel:+" + callNumber}><ContactIcon/><span>Call now</span></a>
      <a aria-label="WhatsApp Skyyatra Holidays" href={whatsapp("Hello Skyyatra Holidays, please help me plan my trip.")} target="_blank" rel="noopener noreferrer"><ContactIcon chat/><span>WhatsApp</span></a>
    </nav>
        <GlobalModals/>
      </TravelProvider>
    </body>
  </html>;
}
