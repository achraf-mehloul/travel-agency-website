import type { LucideIcon } from "lucide-react";

import { BookButton } from "@/components/site/BookButton";
import type { Trip } from "@/data/trips";
import { formatDZD } from "@/lib/site";

/** One flight or ferry crossing in a results list. */
export function TripRow({ trip, icon: Icon }: { trip: Trip; icon: LucideIcon }) {
  return (
    <article className="grid gap-5 rounded-xl border border-border bg-card p-5 md:grid-cols-[11rem_minmax(0,1fr)_auto] md:items-center md:gap-8 md:px-7">
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{trip.date}</p>
        <p className="mt-1 truncate text-sm font-semibold">{trip.operator}</p>
      </div>

      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
        <div>
          <p className="text-lg font-bold">{trip.from.time}</p>
          <p className="text-xs text-muted-foreground">{trip.from.place}</p>
        </div>
        <div className="min-w-0 text-center">
          <p className="text-[11px] font-medium">{trip.duration}</p>
          <div className="my-1.5 flex items-center gap-2 text-primary">
            <span className="size-1.5 shrink-0 rounded-full bg-current" />
            <span className="h-px flex-1 bg-current opacity-50" />
            <Icon className="size-4 shrink-0" aria-hidden />
          </div>
          <p className="truncate text-[11px] text-muted-foreground">{trip.note}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold">{trip.to.time}</p>
          <p className="text-xs text-muted-foreground">{trip.to.place}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 md:flex-col md:items-end md:gap-2">
        <p className="text-lg font-bold">{formatDZD(trip.price)}</p>
        <BookButton label="Select" />
      </div>
    </article>
  );
}
