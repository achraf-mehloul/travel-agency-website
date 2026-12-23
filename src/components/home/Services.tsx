import { Link } from "@tanstack/react-router";
import { ArrowRight, BedDouble, FileCheck, Plane, Ship } from "lucide-react";

const services = [
  { to: "/flights", icon: Plane, title: "Flight Tickets", text: "Domestic and international flights at the best fares." },
  { to: "/ferries", icon: Ship, title: "Ferry Tickets", text: "Cross the Mediterranean with or without your car." },
  { to: "/hotels", icon: BedDouble, title: "Hotel Booking", text: "Hand-picked hotels for every budget, worldwide." },
  { to: "/visa", icon: FileCheck, title: "Visa Services", text: "We prepare and follow up your visa application." },
] as const;

export function Services() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">Our Services</h2>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        Everything you need for your trip, handled by one agency.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ to, icon: Icon, title, text }) => (
          <Link
            key={to}
            to={to}
            className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Icon className="size-5" />
            </span>
            <h3 className="mt-5 text-base font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold">
              Explore
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
