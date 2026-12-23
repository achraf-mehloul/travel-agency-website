import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";

const title = "Template — Flights, Ferries, Hotels & Visas";
const description =
  "Discover destinations worldwide and book flights, ferries, hotels and visa services, with prices in Algerian Dinar.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Services />
    </>
  );
}
