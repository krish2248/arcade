# Krish's Arcade

One home for all my browser games: Connect 4, Ultimate Tic-Tac-Toe, Rock Paper Scissors Lizard Spock, a 3D dice roller, Choicebound (interactive fiction) and 2048.

**Live:** https://krish2248.github.io/arcade/

![Home page, Neon theme](docs/screenshot.png)

## Features
- **Home:** game cards with animated previews, genre filter, "your best" per game, "continue where you left off", and a daily strip (Connect 4 puzzle, Ultimate TTT puzzle, dice odds, story of the day) with streak flames.
- **Play pages** (`/play/<game>/`): the game embedded full-size, full-screen button, and a real how-to-play / strategy article; per-page title, description, Open Graph image and `VideoGame` structured data.
- **Profile:** XP and levels computed from every game's progress, 10 achievements, avatar and name, export/import of progress to move devices.
- **Leaderboards:** your bests in every game. Global boards need accounts (not live).
- Four shared themes (Neon, Paper, Terminal, Light) and global mute — chosen once, used by every game.
- About, privacy (no cookies, no tracking) and imprint pages; sitemap and robots.txt.

## How the games are included
Each game stays in its own repository and deploys to its own GitHub Pages path. The hub embeds the deployed game in an iframe. Because everything is served from `krish2248.github.io`, all games share `localStorage`: the kit in each game writes `arcade:progress`, `arcade:theme` and `arcade:muted`, and the hub reads them. No submodules, no build coupling — a game can ship without touching the hub.

## Run
```bash
npm install
npm run dev      # generates play pages, OG images and sitemap, then starts Vite
npm test
npm run build
```
Optional build variables are listed in `.env.example` (Supabase accounts, PostHog, AdSense). With none set the site makes no third-party requests.

## Custom domain (when bought)
GitHub Pages: add a `CNAME` file in `public/` with the domain; at the DNS host create `A` records for the apex to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (and `AAAA` 2606:50c0:8000::153 … 8003::153) or a `CNAME` for `www` to `krish2248.github.io`; then enable "Enforce HTTPS" in the repo's Pages settings. Note: on a custom domain the hub and games only share progress if the games move to the same domain.

MIT licence.
