export const SITE_NAME = "Template";

export const NAV_ITEMS = [
  { label: "Home", short: "Home", to: "/" },
  { label: "Flight Tickets", short: "Flights", to: "/flights" },
  { label: "Ferry Tickets", short: "Ferries", to: "/ferries" },
  { label: "Hotel Booking", short: "Hotels", to: "/hotels" },
  { label: "Visa Services", short: "Visa", to: "/visa" },
] as const;

/** All prices on the site are shown in Algerian Dinar. */
export function formatDZD(amount: number): string {
  return `${amount.toLocaleString("en-US")} DZD`;
}
