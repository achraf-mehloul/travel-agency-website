import type { LucideIcon } from "lucide-react";

import { BookButton } from "@/components/site/BookButton";
import type { Trip } from "@/data/trips";
import { formatDZD } from "@/lib/site";

/** One flight or ferry crossing, drawn as a boarding-pass style ticket. */
export function TripRow({ trip, icon: Icon }: { trip: Trip; icon: LucideIcon }) {
  return (
    <article className="glass grid overflow-hidden rounded-3xl md:grid-cols-[minmax(0,1fr)_15rem]">
      <div className="min-w-0 p-5 sm:p-7">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Icon className="size-4" aria-hidden />
          </span>
          <p className="truncate text-sm font-semibold">{trip.operator}</p>
          <p className="shrink-0 rounded-full bg-foreground/8 px-3 py-1.5 text-[11px] font-medium text-muted-foreground">
            {trip.date}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 sm:gap-6">
          <div>
            <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">{trip.from.time}</p>
            <p className="mt-1 text-xs text-muted-foreground">{trip.from.place}</p>
          </div>
          <div className="min-w-0 text-center">
            <p className="text-[11px] font-semibold">{trip.duration}</p>
            <div className="my-2 flex items-center gap-2">
              <span className="size-2 shrink-0 rounded-full border-2 border-primary" />
              <span className="h-px flex-1 border-t border-dashed border-foreground/30" />
              <Icon className="size-4 shrink-0 text-primary" aria-hidden />
              <span className="h-px flex-1 border-t border-dashed border-foreground/30" />
              <span className="size-2 shrink-0 rounded-full bg-primary" />
            </div>
            <p className="truncate text-[11px] text-muted-foreground">{trip.note}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">{trip.to.time}</p>
            <p className="mt-1 text-xs text-muted-foreground">{trip.to.place}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-dashed border-foreground/25 bg-primary/8 p-5 sm:px-7 md:flex-col md:items-stretch md:justify-center md:border-l md:border-t-0">
        <p>
          <span className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            One way
          </span>
          <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
            {formatDZD(trip.price)}
          </span>
        </p>
        <BookButton label="Select" className="px-7 py-3" />
      </div>
    </article>
  );
}
