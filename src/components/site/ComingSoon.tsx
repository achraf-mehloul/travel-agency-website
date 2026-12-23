export function ComingSoon({ title }: { title: string }) {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-5 pt-20 text-center">
      <h1 className="text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 text-sm text-muted-foreground">This page is coming soon.</p>
    </section>
  );
}
