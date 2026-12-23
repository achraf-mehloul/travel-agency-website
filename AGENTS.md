<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Shared layout (Navbar, Footer) lives in `src/components/site` and is mounted in `__root.tsx`; page sections live in `src/components/<page>`, mock data in `src/data`. Why: each page is built in a separate phase and must reuse the same shell.
- Site name, nav items and price formatting come from `src/lib/site.ts`; always format prices with `formatDZD`. Why: one place to rename the brand and keep the currency consistent.
- Images and videos are real files in `public/images` and `public/videos`, referenced by plain paths (`/images/x.jpg`); never `.asset.json` pointers or remote URLs. Why: the user uploads the site to their own hosting.
- Day palette is `:root`, night palette is `.dark` on `<html>` (saved in localStorage `theme`); sections over a photo or video carry `on-photo` to keep the night palette. Why: hero text must stay light in both modes.
