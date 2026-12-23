import { Link } from "@tanstack/react-router";
import { BedDouble, FileCheck, House, Plane, Ship, type LucideIcon } from "lucide-react";

import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { NAV_ITEMS } from "@/lib/site";

const icons: Record<(typeof NAV_ITEMS)[number]["to"], LucideIcon> = {
  "/": House,
  "/flights": Plane,
  "/ferries": Ship,
  "/hotels": BedDouble,
  "/visa": FileCheck,
};

export function Navbar() {
  return (
    <>
      <header className="on-photo absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
          <Logo />

          <nav
            className="glass hidden items-center gap-1 rounded-full p-1.5 lg:flex"
            aria-label="Main"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                className="rounded-full px-4 py-2 text-xs font-medium text-foreground/70 transition-colors hover:text-foreground data-[status=active]:bg-foreground/15 data-[status=active]:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              to="/flights"
              className="glass rounded-full px-5 py-2 text-xs font-semibold transition-colors hover:bg-foreground hover:text-background"
            >
              Book a Trip
            </Link>
          </div>
        </div>
      </header>

      {/* Phone-style tab bar */}
      <nav
        aria-label="Mobile"
        className="glass-bar fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 grid grid-cols-5 gap-1 rounded-3xl p-2 lg:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = icons[item.to];
          return (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-semibold text-foreground/75 transition active:scale-95 data-[status=active]:bg-primary data-[status=active]:text-primary-foreground data-[status=active]:shadow-card"
            >
              <Icon className="size-[22px]" strokeWidth={2.2} aria-hidden />
              <span className="truncate">{item.short}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
