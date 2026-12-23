import { Bookmark, Star } from "lucide-react";
import { useState } from "react";

import type { Place } from "@/data/home";
import { formatDZD } from "@/lib/site";
import { cn } from "@/lib/utils";

export function PlaceCard({ place }: { place: Place }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="w-52 shrink-0 snap-start sm:w-60 xl:w-64">
      <h3 className="truncate text-xs font-semibold">{place.title}</h3>
      <div className="mt-2 flex gap-1" aria-label={`Rated ${place.rating} out of 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={cn(
              "size-2.5",
              i < place.rating ? "fill-foreground text-foreground" : "text-foreground/40",
            )}
          />
        ))}
      </div>
      <div className="relative mt-3 aspect-[3/4] overflow-hidden rounded-xl shadow-card">
        <img
          src={place.image}
          alt={place.title}
          loading="lazy"
          className="size-full object-cover"
        />
        <button
          type="button"
          onClick={() => setSaved((v) => !v)}
          aria-label={saved ? `Remove ${place.title} from saved` : `Save ${place.title}`}
          aria-pressed={saved}
          className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105"
        >
          <Bookmark className={cn("size-4", saved && "fill-background")} />
        </button>
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/90 to-transparent p-3 pt-10">
          <p className="text-[10px] uppercase tracking-wider text-foreground/70">From</p>
          <p className="text-sm font-bold">{formatDZD(place.priceFrom)}</p>
        </div>
      </div>
    </article>
  );
}
