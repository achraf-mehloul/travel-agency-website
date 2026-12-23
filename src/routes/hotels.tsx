import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Check, MapPin, Star, Users } from "lucide-react";

import { BookButton } from "@/components/site/BookButton";
import { PageHero } from "@/components/site/PageHero";
import { SearchBar, type SearchField } from "@/components/site/SearchBar";
import { hotels } from "@/data/hotels";
import { formatDZD } from "@/lib/site";

const fields: SearchField[] = [
  { label: "Destination", type: "text", defaultValue: "Istanbul, Turkey", icon: MapPin },
  { label: "Check-in", type: "date", defaultValue: "2027-01-16", icon: CalendarDays },
  { label: "Check-out", type: "date", defaultValue: "2027-01-23", icon: CalendarDays },
  { label: "Guests", type: "number", defaultValue: "2", icon: Users },
];

const title = "Hotel Booking — Template";
const description = "Find and book hotels worldwide with prices in Algerian Dinar.";

export const Route = createFileRoute("/hotels")({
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
  component: HotelsPage,
});

function HotelsPage() {
  return (
    <>
      <PageHero
        image="/images/hero-hotels.jpg"
        eyebrow="Hotel Booking"
        title="Stay Somewhere Special"
        text="Hand-picked hotels and resorts for every budget, confirmed before you travel."
      >
        <SearchBar fields={fields} cta="Search Hotels" />
      </PageHero>

      <section id="results" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
          Featured Hotels
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">Prices per night for two guests.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {hotels.map((hotel) => (
            <article
              key={hotel.name}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
            >
              <img
                src={hotel.image}
                alt={hotel.name}
                width={960}
                height={720}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex gap-1" role="img" aria-label={`${hotel.stars} star hotel`}>
                  {Array.from({ length: hotel.stars }, (_, i) => (
                    <Star key={i} className="size-3 fill-brand text-brand" />
                  ))}
                </div>
                <h3 className="mt-3 text-base font-semibold">{hotel.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="size-3.5" aria-hidden />
                  {hotel.city}
                </p>
                <ul className="mt-4 grid gap-1.5 text-xs text-foreground/80">
                  {hotel.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <Check className="size-3.5 text-primary" aria-hidden />
                      {perk}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                  <p>
                    <span className="block text-[11px] text-muted-foreground">Per night</span>
                    <span className="text-base font-bold">{formatDZD(hotel.pricePerNight)}</span>
                  </p>
                  <BookButton />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
