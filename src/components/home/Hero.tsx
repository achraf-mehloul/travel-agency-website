import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";

import { PlaceCard } from "@/components/home/PlaceCard";
import { destinations } from "@/data/home";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

export function Hero() {
  const [index, setIndex] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });
  const settleTimer = useRef<number | undefined>(undefined);
  const total = destinations.length;

  // Background videos play only for visitors who have not asked for reduced motion.
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    setPlayVideo(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return () => window.clearTimeout(settleTimer.current);
  }, []);

  const current = destinations[index];
  const next = destinations[(index + 1) % total];
  if (!current || !next) return null;

  /** The card whose left edge is closest to the start of the strip. */
  const nearestIndex = () => {
    const el = stripRef.current;
    if (!el) return 0;
    let best = 0;
    let bestDistance = Infinity;
    for (let i = 0; i < total; i++) {
      const card = el.children[i];
      if (!(card instanceof HTMLElement)) continue;
      const distance = Math.abs(card.offsetLeft - el.scrollLeft);
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
      }
    }
    return best;
  };

  const scrollToIndex = (i: number) => {
    const el = stripRef.current;
    const card = el?.children[i];
    if (el && card instanceof HTMLElement) {
      el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    }
    setIndex(i);
  };

  const go = (step: number) => scrollToIndex((index + step + total) % total);

  // When the strip stops moving, the destination it rests on becomes the background.
  const onScroll = () => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      if (drag.current.active) return;
      if (stripRef.current) stripRef.current.style.scrollSnapType = "";
      setIndex(nearestIndex());
    }, 120);
  };

  // Mouse drag (touch screens scroll the strip natively).
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current.moved = false;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScroll: e.currentTarget.scrollLeft,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      e.currentTarget.style.scrollSnapType = "none";
    }
    if (d.moved) e.currentTarget.scrollLeft = d.startScroll - dx;
  };

  const endDrag = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (d.moved) scrollToIndex(nearestIndex());
  };

  return (
    <section className="on-photo relative flex min-h-svh flex-col overflow-hidden">
      {destinations.map((d, i) => (
        <img
          key={d.name}
          src={d.image}
          alt=""
          width={1792}
          height={1008}
          fetchPriority={i === 0 ? "high" : "low"}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-700",
            i === index ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      {playVideo && (
        <video
          key={current.video}
          src={current.video}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          tabIndex={-1}
          onCanPlay={(e) => e.currentTarget.classList.remove("opacity-0")}
          className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-r from-background/85 via-background/50 to-background/25" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background to-transparent" />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 pb-8 pt-28 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6 lg:pl-24">
        {/* Slide timeline */}
        <div className="absolute left-8 top-1/2 hidden h-72 -translate-y-1/2 flex-col items-center justify-between lg:flex">
          <span className="absolute inset-y-0 w-px bg-foreground/25" aria-hidden />
          {destinations.map((d, i) => (
            <button
              key={d.name}
              type="button"
              onClick={() => scrollToIndex(i)}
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
          <Link
            to="/flights"
            className="mt-8 inline-flex items-center gap-6 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary/85"
          >
            Explore
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div
          ref={stripRef}
          role="group"
          aria-label="Destinations"
          onScroll={onScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          className="no-scrollbar relative -mr-5 flex min-w-0 cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto select-none active:cursor-grabbing sm:-mr-8 lg:gap-5"
        >
          {destinations.map((d, i) => (
            <PlaceCard
              key={d.name}
              title={d.place.title}
              image={d.place.image}
              rating={d.place.rating}
              active={i === index}
              eager={i < 2}
              onSelect={() => {
                if (!drag.current.moved) scrollToIndex(i);
              }}
            />
          ))}
          {/* Room after the last card so it can also rest at the start of the strip */}
          <div
            aria-hidden
            className="w-[calc(100%-14rem)] shrink-0 sm:w-[calc(100%-16rem)] xl:w-[calc(100%-17.25rem)]"
          />
        </div>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-5 pb-32 sm:px-8 lg:pb-8 lg:pl-24">
        <p className="truncate text-2xl font-bold text-foreground/15 sm:text-4xl" aria-hidden>
          {next.name}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous destination"
            className="inline-flex size-10 items-center justify-center glass rounded-full transition-colors hover:bg-foreground/30"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next destination"
            className="inline-flex size-10 items-center justify-center glass rounded-full transition-colors hover:bg-foreground/30"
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
