import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, MapPin, Star, Users } from "lucide-react";

import { BookButton } from "@/components/site/BookButton";
import { PageHero } from "@/components/site/PageHero";
import { PhotoCard } from "@/components/site/PhotoCard";
import { SectionHeading } from "@/components/site/SectionHeading";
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
        path="/hotels"
        image="/images/hero-hotels.jpg"
        eyebrow="Hotel Booking"
        title="Stay Somewhere Special"
        text="Hand-picked hotels and resorts for every budget, confirmed before you travel."
      >
        <SearchBar fields={fields} cta="Search Hotels" />
      </PageHero>

      <section id="results" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Hand-picked"
          title="Featured Hotels"
          text="Prices per night for two guests."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {hotels.map((hotel) => (
            <PhotoCard key={hotel.name} image={hotel.image} alt={hotel.name}>
              <div
                className="glass mb-auto flex gap-1 self-start rounded-full px-3 py-2"
                role="img"
                aria-label={`${hotel.stars} star hotel`}
              >
                {Array.from({ length: hotel.stars }, (_, i) => (
                  <Star key={i} className="size-3 fill-brand text-brand" />
                ))}
              </div>
              <h3 className="text-lg font-bold leading-tight">{hotel.name}</h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-foreground/75">
                <MapPin className="size-3.5 shrink-0" aria-hidden />
                <span className="truncate">{hotel.city}</span>
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {hotel.perks.map((perk) => (
                  <li key={perk} className="rounded-full bg-foreground/15 px-2.5 py-1 text-[11px] font-medium">
                    {perk}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-end justify-between gap-3 border-t border-foreground/20 pt-4">
                <p className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-foreground/60">
                    Per night
                  </span>
                  <span className="text-base font-extrabold">{formatDZD(hotel.pricePerNight)}</span>
                </p>
                <BookButton className="shrink-0" />
              </div>
            </PhotoCard>
          ))}
        </div>
      </section>
    </>
  );
}
