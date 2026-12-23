import { createFileRoute } from "@tanstack/react-router";

import { ComingSoon } from "@/components/site/ComingSoon";

const title = "Ferry Tickets — Template";
const description = "Book ferry crossings across the Mediterranean with prices in Algerian Dinar.";

export const Route = createFileRoute("/ferries")({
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
  component: () => <ComingSoon title="Ferry Tickets" />,
});
