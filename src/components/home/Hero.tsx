import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { PlaceCard } from "@/components/home/PlaceCard";
import { destinations, places } from "@/data/home";
import { formatDZD } from "@/lib/site";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

export function Hero() {
  const [index, setIndex] = useState(0);
  const total = destinations.length;
  const current = destinations[index];
  const next = destinations[(index + 1) % total];
  if (!current || !next) return null;

  const go = (step: number) => setIndex((i) => (i + step + total) % total);

  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden">
      {destinations.map((d, i) => (
        <img
          key={d.name}
          src={d.image}
          alt=""
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "low"}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-700",
            i === index ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-r from-background/85 via-background/45 to-background/10" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background to-transparent" />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 pb-8 pt-28 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6 lg:pl-24">
        {/* Slide timeline */}
        <div className="absolute left-8 top-1/2 hidden h-72 -translate-y-1/2 flex-col items-center justify-between lg:flex">
          <span className="absolute inset-y-0 w-px bg-foreground/25" aria-hidden />
          {destinations.map((d, i) => (
            <button
              key={d.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${d.name}`}
              aria-current={i === index}
              className={cn(
                "relative rounded-full bg-foreground transition-all",
                i === index ? "size-4 ring-4 ring-foreground/25" : "size-1.5 opacity-70",
              )}
            />
          ))}
        </div>

        <div className="min-w-0">
          <h1 className="text-5xl font-extrabold uppercase leading-none tracking-tight sm:text-7xl xl:text-8xl">
            {current.name}
          </h1>
          <p className="mt-5 max-w-md text-xs leading-relaxed text-foreground/75 sm:text-sm">
            {current.description}
          </p>
          <p className="mt-4 text-sm text-foreground/75">
            Trips from <span className="font-bold text-foreground">{formatDZD(current.priceFrom)}</span>
          </p>
          <Link
            to="/flights"
            className="mt-8 inline-flex items-center gap-6 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary/85"
          >
            Explore
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="no-scrollbar -mr-5 flex min-w-0 snap-x gap-4 overflow-x-auto pr-5 sm:-mr-8 sm:pr-8 lg:gap-5">
          {places.map((place) => (
            <PlaceCard key={place.title} place={place} />
          ))}
        </div>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-5 pb-8 sm:px-8 lg:pl-24">
        <p
          className="truncate text-2xl font-bold text-foreground/15 sm:text-4xl"
          aria-hidden
        >
          {next.name}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous destination"
            className="inline-flex size-10 items-center justify-center rounded-full bg-foreground/15 backdrop-blur-md transition-colors hover:bg-foreground/30"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next destination"
            className="inline-flex size-10 items-center justify-center rounded-full bg-foreground/15 backdrop-blur-md transition-colors hover:bg-foreground/30"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
        <p className="flex items-center justify-end gap-3 text-xs font-medium">
          {pad(index + 1)}
          <span className="h-px w-8 bg-foreground/40" aria-hidden />
          <span className="text-foreground/60">{pad(total)}</span>
        </p>
      </div>
    </section>
  );
}
