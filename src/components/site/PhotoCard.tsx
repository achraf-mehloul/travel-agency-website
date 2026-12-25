import type { ReactNode } from "react";

/** Tall photo card with its text laid over the picture, like the homepage place cards. */
export function PhotoCard({ image, alt, children }: { image: string; alt: string; children: ReactNode }) {
  return (
    <article className="on-photo group relative isolate aspect-[3/4] overflow-hidden rounded-3xl shadow-card">
      <img
        src={image}
        alt={alt}
        width={720}
        height={960}
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/40 to-transparent" />
      <div className="flex size-full flex-col justify-end p-5">{children}</div>
    </article>
  );
}
