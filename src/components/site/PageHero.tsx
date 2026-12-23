import type { ReactNode } from "react";

type PageHeroProps = {
  image: string;
  eyebrow: string;
  title: string;
  text: string;
  children?: ReactNode;
};

export function PageHero({ image, eyebrow, title, text, children }: PageHeroProps) {
  return (
    <section className="on-photo relative isolate flex min-h-[36rem] flex-col justify-end overflow-hidden">
      <img
        src={image}
        alt=""
        width={1792}
        height={1008}
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/85 via-background/40 to-background/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-background to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-10 pt-32 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/70">
          {eyebrow}
        </p>
        <h1 className="mt-4 text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-6xl xl:text-7xl">
          {title}
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-foreground/75">{text}</p>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
