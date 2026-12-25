import { toast } from "sonner";

import { cn } from "@/lib/utils";

/** Call-to-action used on every listing. Booking is not connected in this template. */
export function BookButton({ label = "Book Now", className }: { label?: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => toast("Online booking is not connected yet in this template.")}
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/85",
        className,
      )}
    >
      {label}
    </button>
  );
}
