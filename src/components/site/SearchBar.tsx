import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import type { FormEvent } from "react";

export type SearchField = {
  label: string;
  type: "text" | "date" | "number";
  defaultValue: string;
  icon: LucideIcon;
};

/** White search bar shown at the bottom of a page hero. Scrolls to the #results section. */
export function SearchBar({ fields, cta }: { fields: SearchField[]; cta: string }) {
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 rounded-2xl border border-foreground/40 bg-foreground/85 p-5 backdrop-blur-xl text-background shadow-card [color-scheme:light] sm:grid-cols-2 lg:flex lg:items-end lg:gap-6 lg:px-7"
    >
      {fields.map(({ label, type, defaultValue, icon: Icon }) => (
        <label
          key={label}
          className="block min-w-0 border-b border-background/15 pb-2 focus-within:border-primary lg:flex-1"
        >
          <span className="text-[11px] text-background/60">{label}</span>
          <span className="mt-1 flex items-center gap-2">
            <Icon className="size-4 shrink-0 text-primary" aria-hidden />
            <input
              type={type}
              defaultValue={defaultValue}
              min={type === "number" ? 1 : undefined}
              className="w-full min-w-0 bg-transparent text-sm font-medium outline-hidden"
            />
          </span>
        </label>
      ))}
      <button
        type="submit"
        className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 sm:col-span-2"
      >
        {cta}
        <ArrowUpRight className="size-4" />
      </button>
    </form>
  );
}
