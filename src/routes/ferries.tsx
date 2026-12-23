import { createFileRoute } from "@tanstack/react-router";
import { Anchor, CalendarDays, Car, MapPin, Ship, Users } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { SearchBar, type SearchField } from "@/components/site/SearchBar";
import { TripRow } from "@/components/site/TripRow";
import { ferries } from "@/data/trips";

const fields: SearchField[] = [
  { label: "From port", type: "text", defaultValue: "Algiers", icon: Anchor },
  { label: "To port", type: "text", defaultValue: "Marseille", icon: MapPin },
  { label: "Departure", type: "date", defaultValue: "2027-01-16", icon: CalendarDays },
  { label: "Passengers", type: "number", defaultValue: "2", icon: Users },
  { label: "Vehicle", type: "text", defaultValue: "1 car", icon: Car },
];

const title = "Ferry Tickets — Template";
const description = "Book ferry crossings across the Mediterranean with prices in Algerian Dinar.";

export const Route = createFileRoute("/ferries")({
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
  component: FerriesPage,
});

function FerriesPage() {
  return (
    <>
      <PageHero
        image="/images/hero-ferries.jpg"
        eyebrow="Ferry Booking"
        title="Cross the Mediterranean"
        text="Comfortable crossings from Algerian ports to France and Spain, with or without your car."
      >
        <SearchBar fields={fields} cta="Search Ferries" />
      </PageHero>

      <section id="results" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
          Upcoming Crossings
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          One-way fares per adult passenger. Vehicles and cabins are priced separately.
        </p>
        <div className="mt-10 grid gap-4">
          {ferries.map((trip) => (
            <TripRow key={`${trip.operator}-${trip.date}-${trip.from.place}`} trip={trip} icon={Ship} />
          ))}
        </div>
      </section>
    </>
  );
}
