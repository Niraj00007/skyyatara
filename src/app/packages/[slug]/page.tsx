import Link from "next/link";
import { notFound } from "next/navigation";
import { getPackageBySlug } from "@/services/api/packages";
import { whatsapp } from "@/app/contact";
import s from "@/app/skyyatra.module.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const trip = await getPackageBySlug((await params).slug);
  return { title: trip?.name, description: trip?.shortDescription };
}

export default async function PackagePage({ params }: Props) {
  const trip = await getPackageBySlug((await params).slug);
  if (!trip) notFound();
  return <main className={s.guide}>
    <Link href={`/destinations/${trip.destinationSlug}`}>← {trip.destinationName} destination guide</Link>
    <header className={s.guideHead}><div><p className={s.region}>{trip.duration}</p>
      <h1>{trip.name}</h1><p className={s.route}>{trip.route || trip.destinationName}</p>
      <p>{trip.shortDescription}</p><strong>{trip.priceFormatted} {trip.pricingBasis}</strong>
      <a className={s.primary} href={whatsapp("Hello Skyyatra Holidays, please confirm dates and availability for " + trip.name + ".")}>Enquire on WhatsApp ↗</a>
    </div><img src={trip.heroImage} alt={trip.destinationName + " scenery"}/></header>
    {trip.itinerary?.length ? <section><h2>Day by day</h2><ol className={s.days}>{trip.itinerary.map(day =>
      <li key={day.day}><b>Day {day.day}</b><h3>{day.title}</h3><p>{day.description}</p></li>)}</ol></section> :
      <section><h2>Plan your route</h2><p>{trip.fullDescription || trip.shortDescription} Share your arrival point, dates and number of travellers for a day-by-day schedule.</p></section>}
    <div className={s.terms}>{[["Included",trip.inclusions],["Budget separately",trip.exclusions]].map(([title,items]) =>
      Array.isArray(items) && items.length > 0 && <section key={String(title)}><h2>{title}</h2><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></section>)}</div>
    <Link className={s.quote} href="/#holiday-packages">Compare all holiday packages →</Link>
  </main>;
}
