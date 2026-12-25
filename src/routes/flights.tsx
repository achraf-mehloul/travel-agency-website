import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeftRight, CalendarDays, MapPin, Plane, PlaneTakeoff, Users } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { SearchBar, type SearchField } from "@/components/site/SearchBar";
import { PhotoCard } from "@/components/site/PhotoCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TripRow } from "@/components/site/TripRow";
import { flightRoutes, flights } from "@/data/trips";
import { formatDZD } from "@/lib/site";

const fields: SearchField[] = [
  { label: "From", type: "text", defaultValue: "Algiers (ALG)", icon: PlaneTakeoff },
  { label: "To", type: "text", defaultValue: "Istanbul (IST)", icon: MapPin },
  { label: "Departure", type: "date", defaultValue: "2027-01-16", icon: CalendarDays },
  { label: "Return", type: "date", defaultValue: "2027-01-23", icon: ArrowLeftRight },
  { label: "Travelers", type: "number", defaultValue: "1", icon: Users },
];

const title = "Flight Tickets — Template";
const description = "Book domestic and international flight tickets with prices in Algerian Dinar.";

export const Route = createFileRoute("/flights")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FlightsPage,
});

function FlightsPage() {
  return (
    <>
      <PageHero
        path="/flights"
        image="/images/hero-flights.jpg"
        eyebrow="Flight Booking"
        title="Fly Smarter, Explore Further"
        text="Compare fares from the airlines you trust and reserve your seat in a few minutes."
      >
        <SearchBar fields={fields} cta="Search Flights" />
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pt-14 sm:px-8 lg:pt-20">
        <SectionHeading
          eyebrow="From Algiers"
          title="Popular Routes"
          text="Lowest one-way fare per traveler on our most requested destinations."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {flightRoutes.map((route) => (
            <PhotoCard key={route.city} image={route.image} alt={route.city}>
              <p className="truncate text-[10px] font-semibold uppercase tracking-widest text-foreground/70">
                {route.country}
              </p>
              <h3 className="mt-1 text-xl font-extrabold uppercase tracking-tight sm:text-2xl">
                {route.city}
              </h3>
              <p className="glass mt-3 self-start rounded-full px-3 py-1.5 text-[11px] font-semibold">
                From {formatDZD(route.price)}
              </p>
            </PhotoCard>
          ))}
        </div>
      </section>

      <section id="results" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Departures"
          title="Available Flights"
          text="One-way fares per traveler, taxes included."
        />
        <div className="mt-10 grid gap-4">
          {flights.map((trip) => (
            <TripRow key={`${trip.operator}-${trip.date}-${trip.from.time}`} trip={trip} icon={Plane} />
          ))}
        </div>
      </section>
    </>
  );
}
