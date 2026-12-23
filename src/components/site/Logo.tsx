import { Link } from "@tanstack/react-router";
import { Send } from "lucide-react";

import { SITE_NAME } from "@/lib/site";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
      <Send className="size-5 text-brand" aria-hidden />
      {SITE_NAME}
    </Link>
  );
}
