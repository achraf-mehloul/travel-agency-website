import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";

import { BookButton } from "@/components/site/BookButton";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { visaSteps, visas } from "@/data/visas";
import { formatDZD } from "@/lib/site";

const title = "Visa Services — Template";
const description = "Get help preparing and submitting your visa application.";

export const Route = createFileRoute("/visa")({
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
  component: VisaPage,
});

function VisaPage() {
  return (
    <>
      <PageHero
        path="/visa"
        image="/images/hero-visa.jpg"
        eyebrow="Visa Services"
        title="Your Visa, Handled"
        text="We prepare your file, book your appointment and follow your application until you get an answer."
      >
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-foreground/70">
          How it works
        </h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {visaSteps.map((step, i) => (
            <li key={step.title} className="glass grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-3xl p-5">
              <span className="text-3xl font-extrabold leading-none text-foreground/35" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-foreground/70">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Destinations"
          title="Visa Assistance"
          text="Agency service fees per applicant. Embassy and visa centre fees are paid separately."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visas.map((visa) => (
            <article key={visa.country} className="glass relative flex flex-col overflow-hidden rounded-3xl">
              <p
                className="pointer-events-none absolute -right-2 -top-3 whitespace-nowrap text-7xl font-extrabold uppercase tracking-tight text-foreground/5"
                aria-hidden
              >
                {visa.country}
              </p>
              <div className="relative flex-1 p-6 sm:p-7">
                <p className="inline-flex rounded-full bg-primary/15 px-3 py-1.5 text-[11px] font-semibold">
                  {visa.type}
                </p>
                <h3 className="mt-5 text-2xl font-extrabold uppercase tracking-tight">
                  {visa.country}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="size-3.5 shrink-0" aria-hidden />
                  {visa.processing}
                </p>
                <ul className="mt-6 grid gap-2.5 text-sm">
                  {visa.documents.map((doc) => (
                    <li key={doc} className="flex items-center gap-3">
                      <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3" aria-hidden />
                      </span>
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative flex items-end justify-between gap-3 border-t border-dashed border-foreground/25 bg-primary/8 px-6 py-5 sm:px-7">
                <p>
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Service fee
                  </span>
                  <span className="text-xl font-extrabold tracking-tight">{formatDZD(visa.serviceFee)}</span>
                </p>
                <BookButton label="Apply Now" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
