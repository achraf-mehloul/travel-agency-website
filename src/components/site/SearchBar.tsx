import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import type { FormEvent } from "react";

export type SearchField = {
  label: string;
  type: "text" | "date" | "number";
  defaultValue: string;
  icon: LucideIcon;
};

/** Glass search panel shown inside a page hero. Scrolls to the #results section. */
export function SearchBar({ fields, cta }: { fields: SearchField[]; cta: string }) {
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="glass grid grid-cols-2 gap-2 rounded-3xl p-2.5 lg:flex lg:items-stretch"
    >
      {fields.map(({ label, type, defaultValue, icon: Icon }) => (
        <label
          key={label}
          className="block min-w-0 rounded-2xl border border-transparent bg-foreground/8 px-4 py-3 transition-colors focus-within:border-foreground/50 lg:flex-1"
        >
          <span className="text-[10px] font-semibold uppercase tracking-widest text-foreground/60">
            {label}
          </span>
          <span className="mt-1.5 flex items-center gap-2">
            <Icon className="size-4 shrink-0 text-foreground/70" aria-hidden />
            <input
              type={type}
              defaultValue={defaultValue}
              min={type === "number" ? 1 : undefined}
              className="w-full min-w-0 bg-transparent text-sm font-semibold outline-hidden"
            />
          </span>
        </label>
      ))}
      <button
        type="submit"
        className="col-span-2 inline-flex shrink-0 items-center justify-center gap-3 rounded-2xl bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary/85"
      >
        {cta}
        <ArrowUpRight className="size-4" />
      </button>
    </form>
  );
}
