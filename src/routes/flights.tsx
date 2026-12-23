import { createFileRoute } from "@tanstack/react-router";

import { ComingSoon } from "@/components/site/ComingSoon";

const title = "Flight Tickets — Template";
const description = "Book domestic and international flight tickets with prices in Algerian Dinar.";

export const Route = createFileRoute("/flights")({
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
  component: () => <ComingSoon title="Flight Tickets" />,
});
