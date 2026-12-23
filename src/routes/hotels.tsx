import { createFileRoute } from "@tanstack/react-router";

import { ComingSoon } from "@/components/site/ComingSoon";

const title = "Hotel Booking — Template";
const description = "Find and book hotels worldwide with prices in Algerian Dinar.";

export const Route = createFileRoute("/hotels")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <ComingSoon title="Hotel Booking" />,
});
