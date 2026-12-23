export const SITE_NAME = "Template";

export const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Flight Tickets", to: "/flights" },
  { label: "Ferry Tickets", to: "/ferries" },
  { label: "Hotel Booking", to: "/hotels" },
  { label: "Visa Services", to: "/visa" },
] as const;

/** All prices on the site are shown in Algerian Dinar. */
export function formatDZD(amount: number): string {
  return `${amount.toLocaleString("en-US")} DZD`;
}
