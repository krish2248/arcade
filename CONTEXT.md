# CONTEXT — arcade

## What this is
Hub site for all of Krish's browser games (brief 03). Vite + TypeScript multi-page site on GitHub Pages at /arcade/.

## History
- 2026-12-06/07: created. Home (continue, daily strip, cards with animated SVG previews, genre filter), generated /play/<game>/ pages (iframe of the live game, strategy article, JSON-LD, OG images from sharp), leaderboards (local bests), profile (XP rules, levels, 10 achievements, export/import), about/privacy/imprint, sitemap/robots. Shares the `_kit` design system (themes, mute, progress). 2048-Dark now reports progress too. Vitest (5) + Playwright e2e.
- Embedding choice: iframe of each game's own Pages deploy (simplest; same origin shares localStorage).

## Not done (needs Krish or later work)
- Accounts + global leaderboards (Supabase: project, keys, schema; server-validated daily results).
- Ads (AdSense + TCF v2 CMP) and PostHog — adapters are stubs; only enable with consent banner.
- Custom domain + filling in the imprint placeholders.
- Dice "daily challenge" not built (game has no daily mode).
