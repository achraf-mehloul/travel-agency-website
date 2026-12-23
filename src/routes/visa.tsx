import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";

import { BookButton } from "@/components/site/BookButton";
import { PageHero } from "@/components/site/PageHero";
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
        image="/images/hero-visa.jpg"
        eyebrow="Visa Services"
        title="Your Visa, Handled"
        text="We prepare your file, book your appointment and follow your application until you get an answer."
      />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
          Visa Assistance
        </h2>
        <p className="mt-3 max-w-lg text-sm text-muted-foreground">
          Agency service fees per applicant. Embassy and visa centre fees are paid separately.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visas.map((visa) => (
            <article
              key={visa.country}
              className="flex flex-col rounded-xl border border-border bg-card p-6"
            >
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {visa.type}
              </p>
              <h3 className="mt-2 text-xl font-bold">{visa.country}</h3>
              <p className="mt-3 flex items-center gap-2 text-xs text-foreground/80">
                <Clock className="size-3.5 text-primary" aria-hidden />
                {visa.processing}
              </p>
              <ul className="mt-5 grid gap-2 text-xs text-foreground/80">
                {visa.documents.map((doc) => (
                  <li key={doc} className="flex items-center gap-2">
                    <Check className="size-3.5 text-primary" aria-hidden />
                    {doc}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-end justify-between gap-3 pt-7">
                <p>
                  <span className="block text-[11px] text-muted-foreground">Service fee</span>
                  <span className="text-base font-bold">{formatDZD(visa.serviceFee)}</span>
                </p>
                <BookButton label="Apply Now" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:pb-24">
        <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
          How It Works
        </h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {visaSteps.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-border p-6">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-5 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
