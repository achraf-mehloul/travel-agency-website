import { Bookmark, Star } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

type PlaceCardProps = {
  title: string;
  image: string;
  rating: number;
  active: boolean;
  eager: boolean;
  onSelect: () => void;
};

export function PlaceCard({ title, image, rating, active, eager, onSelect }: PlaceCardProps) {
  const [saved, setSaved] = useState(false);

  return (
    <article onClick={onSelect} className="w-52 shrink-0 snap-start sm:w-60 xl:w-64">
      <h3 className="truncate text-xs font-semibold">{title}</h3>
      <div className="mt-2 flex gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={cn(
              "size-2.5",
              i < rating ? "fill-foreground text-foreground" : "text-foreground/40",
            )}
          />
        ))}
      </div>
      <div
        className={cn(
          "relative mt-3 aspect-[3/4] overflow-hidden rounded-xl border-2 shadow-card transition-all duration-300",
          active ? "border-foreground/80" : "border-transparent opacity-80",
        )}
      >
        <img
          src={image}
          alt={title}
          width={720}
          height={960}
          draggable={false}
          loading={eager ? "eager" : "lazy"}
          className="size-full object-cover"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSaved((v) => !v);
          }}
          aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
          aria-pressed={saved}
          className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105"
        >
          <Bookmark className={cn("size-4", saved && "fill-background")} />
        </button>
      </div>
    </article>
  );
}
