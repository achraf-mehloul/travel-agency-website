import { createFileRoute } from "@tanstack/react-router";
import { Anchor, BedDouble, CalendarDays, Car, MapPin, Ship, Users } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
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

const highlights = [
  { icon: Car, title: "Travel with your car", text: "Add a vehicle to your booking and drive off at the other side." },
  { icon: BedDouble, title: "Seats or private cabins", text: "Choose a reclining seat or a cabin for the overnight crossing." },
  { icon: Anchor, title: "Four departure ports", text: "Sail from Algiers, Oran, Skikda or Béjaïa." },
];

function FerriesPage() {
  return (
    <>
      <PageHero
        path="/ferries"
        image="/images/hero-ferries.jpg"
        eyebrow="Ferry Booking"
        title="Cross the Mediterranean"
        text="Comfortable crossings from Algerian ports to France and Spain, with or without your car."
      >
        <SearchBar fields={fields} cta="Search Ferries" />
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-4 px-5 pt-14 sm:px-8 md:grid-cols-3 lg:gap-5 lg:pt-20">
        {highlights.map(({ icon: Icon, title: name, text }) => (
          <div key={name} className="glass grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-3xl p-6">
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Icon className="size-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-semibold">{name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section id="results" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Sailings"
          title="Upcoming Crossings"
          text="One-way fares per adult passenger. Vehicles and cabins are priced separately."
        />
        <div className="mt-10 grid gap-4">
          {ferries.map((trip) => (
            <TripRow key={`${trip.operator}-${trip.date}-${trip.from.place}`} trip={trip} icon={Ship} />
          ))}
        </div>
      </section>
    </>
  );
}
