"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import GlobeSection from "@/components/GlobeSection";
import CityIntroSection from "@/components/CityIntroSection";
import CityOverviewSection from "@/components/CityOverviewSection";
import AttractionsSection from "@/components/AttractionsSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import MonumentSection from "@/components/MonumentSection";
import { CITIES_DATA } from "@/data/travelData";
import { SEED_PACKAGES } from "@/services/mock/seedData";
import s from "./skyyatra.module.css";

import { callNumber, whatsapp } from "./contact";

const social = {
  Instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  Facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL,
  LinkedIn: process.env.NEXT_PUBLIC_LINKEDIN_URL,
  YouTube: process.env.NEXT_PUBLIC_YOUTUBE_URL,
};

export default function HomePage() {
  const [selectedCityId, setCity] = useState("goa");
  const [selectedMonumentId, setMonument] = useState("baga-beach");
  const currentCity = CITIES_DATA[selectedCityId] || CITIES_DATA.goa;
  const currentMonument = currentCity.attractions.find(item => item.id === selectedMonumentId) || currentCity.attractions[0];

  function selectCity(id: string) {
    const key = Object.prototype.hasOwnProperty.call(CITIES_DATA, id) ? id : "goa";
    setCity(key);
    setMonument(CITIES_DATA[key].attractions[0]?.id || "");
  }

  return <main className={s.page}>
    <header className={s.hero}>
      <div><p className={s.brand}>Skyyatra Holidays</p>
        <h1>From the Goan coast to the Himalayas.</h1>
        <p>Choose a beach break in Goa, a hill-and-backwater route through Kerala, or a Himalayan pilgrimage. Compare the stops, nights and price before you enquire.</p>
        <a className={s.primary} href="#holiday-packages">Explore packages ↓</a>
      </div>
      <figure className={s.heroPhoto}>
        <Image src="/travel/munnar.jpg" alt="Tea gardens across the hills of Munnar, Kerala" fill priority sizes="(max-width: 700px) 100vw, 55vw"/>
        <figcaption><span>Kerala · Western Ghats</span><Link href="/packages/kerala-tour-package">Explore Munnar and the backwaters →</Link></figcaption>
      </figure>
    </header>
    <section id="holiday-packages" className={s.packages}>
      <h2>Find your holiday package</h2>
      <p className={s.intro}>Compare five journeys across Goa, Kerala and Uttarakhand. Each guide lists the route, the price basis and the details to confirm before booking.</p>
      <div className={s.grid}>{SEED_PACKAGES.map(trip => <article key={trip.slug} className={s.card}>
        <Link href={`/packages/${trip.slug}`} aria-label={trip.name}><Image width={800} height={490} src={trip.heroImage} alt={trip.destinationName + " travel scenery"} sizes="(max-width:700px) 100vw, 48vw"/></Link>
        <div><span className={s.region}>{trip.destinationName} · {trip.duration}</span>
          <h3>{trip.name}</h3><p className={s.route}>{trip.route}</p><p>{trip.shortDescription}</p>
          <strong>{trip.priceFormatted} {trip.pricingBasis}</strong>
          <Link className={s.quote} href={`/packages/${trip.slug}`}>Explore this package →</Link>
        </div></article>)}</div>
    </section>

    <GlobeSection selectedCityId={selectedCityId} onSelectCity={selectCity}/>
    <CityIntroSection city={currentCity}/>
    <CityOverviewSection city={currentCity}/>
    <AttractionsSection city={currentCity} onSelectMonument={setMonument}/>
    <ExperiencesSection city={currentCity}/>
    {currentMonument && <MonumentSection monument={currentMonument} siblingMonuments={currentCity.attractions} onSelectMonument={setMonument}/>}
    <section className={s.support}><h2>24/7 customer support</h2>
      <p>For bookings, itinerary changes or help during your trip, contact Skyyatra Holidays.</p>
      <a href={"tel:+" + callNumber}>+{callNumber}</a> · <a href="tel:+919220487586">+91 92204 87586</a>
      <div className={s.social}>{Object.entries(social).filter(([, url]) => url?.startsWith("https://")).map(([name,url]) =>
        <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a>)}</div>
    </section>

  </main>;
}
