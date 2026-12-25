import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { NAV_ITEMS } from "@/lib/site";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  /** The page this hero opens; drives the timeline, arrows and counter. */
  path: (typeof NAV_ITEMS)[number]["to"];
  image: string;
  eyebrow: string;
  title: string;
  text: string;
  children?: ReactNode;
};

const pad = (n: number) => String(n).padStart(2, "0");
const roundButton =
  "glass inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-foreground/30";

/** Full-screen page opener, laid out like the homepage: timeline, big title, arrows and counter. */
export function PageHero({ path, image, eyebrow, title, text, children }: PageHeroProps) {
  const total = NAV_ITEMS.length;
  const index = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.to === path),
  );
  const prev = NAV_ITEMS[(index - 1 + total) % total];
  const next = NAV_ITEMS[(index + 1) % total];
  if (!prev || !next) return null;

  return (
    <section className="on-photo relative isolate flex min-h-svh flex-col overflow-hidden">
      <img
        src={image}
        alt=""
        width={1792}
        height={1008}
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/85 via-background/50 to-background/25" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-background to-transparent" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-8 pt-28 sm:px-8 lg:pl-24">
        {/* Page timeline */}
        <div className="absolute left-8 top-1/2 hidden h-72 -translate-y-1/2 flex-col items-center justify-between lg:flex">
          <span className="absolute inset-y-0 w-px bg-foreground/25" aria-hidden />
          {NAV_ITEMS.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              aria-label={`Go to ${item.label}`}
              className={cn(
                "relative rounded-full bg-foreground transition-all",
                i === index ? "size-4 ring-4 ring-foreground/25" : "size-1.5 opacity-70 hover:opacity-100",
              )}
            />
          ))}
        </div>

        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-foreground/70">
          <span className="h-px w-8 bg-foreground/50" aria-hidden />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl text-5xl font-extrabold uppercase leading-none tracking-tight sm:text-7xl xl:text-8xl">
          {title}
        </h1>
        <p className="mt-5 max-w-md text-xs leading-relaxed text-foreground/75 sm:text-sm">{text}</p>
        {children && <div className="mt-10">{children}</div>}
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-5 pb-32 sm:px-8 lg:pb-8 lg:pl-24">
        <p className="truncate text-2xl font-bold text-foreground/15 sm:text-4xl" aria-hidden>
          {next.short}
        </p>
        <div className="flex gap-3">
          <Link to={prev.to} aria-label={`Previous: ${prev.label}`} className={roundButton}>
            <ChevronLeft className="size-4" />
          </Link>
          <Link to={next.to} aria-label={`Next: ${next.label}`} className={roundButton}>
            <ChevronRight className="size-4" />
          </Link>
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
