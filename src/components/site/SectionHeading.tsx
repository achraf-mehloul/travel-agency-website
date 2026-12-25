/** Heading that opens every section below a page hero. */
export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div>
      <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
        <span className="h-px w-8 bg-primary" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  );
}
