import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeftRight, CalendarDays, MapPin, Plane, PlaneTakeoff, Users } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { SearchBar, type SearchField } from "@/components/site/SearchBar";
import { TripRow } from "@/components/site/TripRow";
import { flights } from "@/data/trips";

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
        image="/images/hero-flights.jpg"
        eyebrow="Flight Booking"
        title="Fly Smarter, Explore Further"
        text="Compare fares from the airlines you trust and reserve your seat in a few minutes."
      >
        <SearchBar fields={fields} cta="Search Flights" />
      </PageHero>

      <section id="results" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
          Available Flights
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          One-way fares per traveler, taxes included.
        </p>
        <div className="mt-10 grid gap-4">
          {flights.map((trip) => (
            <TripRow key={`${trip.operator}-${trip.date}-${trip.from.time}`} trip={trip} icon={Plane} />
          ))}
        </div>
      </section>
    </>
  );
}
