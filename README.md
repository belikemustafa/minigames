# Fandom Arcade

A multi-arena browser minigame suite featuring **14 main hub arenas (44+ mini-games)** across pop culture, engineering, software development, sports, food, motorsport, and 60 FPS canvas reflex challenges—plus 3 additional standalone arenas (`chess.html`, `cosmos.html`, `geography.html`).

**Live Play:** https://minigames-ik3.pages.dev

---

## Arenas & Game Modes

### Main Hub Arenas (`public/index.html`)
- **Mech & Architecture** (`engineering.html`) — Material & Landmark Clash, Mechanical Blitz, Architecture & Structures, and Units, Codes & Tools (IS/ASME/CAD).
- **Movies Arena** (`movies.html`) — Scene Unblur and Cast Match with Hollywood, Indian & World filters, era picks, and 4/6 options.
- **TV & Streaming** (`tv.html`) — Series Unblur, Binge Duel (ratings, seasons, episodes, year), and TV Cast Match via TMDB.
- **Anime Arena** (`anime.html`) — Score / Era Duel and Character Match powered by AniList with genre filters.
- **Pokémon Arena** (`pokemon.html`) — *Who's That Pokémon?* (Easy 4, Medium 6, Hard text-only autocomplete), Gen 1–9 filters, Pokémon cries, and Stat Clash via PokéAPI.
- **Cricket & Football** (`sports.html`) — Stat Clash, Career Path / Jersey, and 60 FPS Super Over / Penalties.
- **Music & Soundtracks** (`music.html`) — 5-Second Hook, Album Cover Unblur (live iTunes pool across 8 genres), and Finish the Lyric.
- **Video Games & Esports** (`gaming.html`) — Sales & Score Duel, Map / Weapon / Boss ID, Studio Match, and Live Game Trivia via OpenTDB.
- **60 FPS Canvas Arcade** (`arcade.html`) — One-thumb canvas reflex games: Stack Tower (slice physics), Asteroid Drift, and Gravity Dash.
- **Food Arena** (`food.html`) — Cuisine Compass & Ingredient Detective (live TheMealDB), Macro Duel, and Knockout Brackets.
- **Cartoons Arena** (`cartoons.html`) — Frame Unblur and Score / Era Duel via TMDB.
- **Dev Arena** (`dev.html`) — GitHub Stars, Spot the Bug, Output?, Language, Big-O Blitz, HTTP & Git, Prod Outage, and Live CS Trivia.
- **Bikes, Cars & Motorsport** (`auto.html`) — Spec Showdown, Headlight Unblur, and Web Audio Exhaust Sound synth notes.
- **Blitz & Challenges** (`blitz.html`) — Timed Blitz (30s / 60s / 90s clocks) and seeded Friend Challenge share links across 8 categories + Live OpenTDB.

### Additional Standalone Arenas
- **Chess & Tactics Arena** (`chess.html`) — Mate-in-1 & Forks, Coordinate & Knight Sprint, and GM Rating Duel.
- **Battles & Space Arena** (`cosmos.html`) — Jutsu & Powers, Power Scale Clash, and Space & Rockets.
- **Geography & World Arena** (`geography.html`) — Flag & Capital Blitz, World Scale Duel, and Live Weather Bet.

---

## Features & Highlights

- **Persistent Arcade Progression** — Session score, win streaks (with 3 / 5 / 10 streak bonuses & milestone bursts), per-mode `localStorage` best scores, and an overall Arcade Rank (*Newcomer* to *Grandmaster*).
- **60 FPS Canvas FX & Web Audio SFX** — Custom particle/shockwave/floating-score engine (`public/js/fx.js`) and synthesized Web Audio sound effects (`public/js/core.js`), both toggleable from the top HUD and respecting `prefers-reduced-motion`.
- **Live APIs + Curated Datasets** — Combines Cloudflare Pages Functions (`functions/api/*` proxying TMDB, AniList, iTunes, and OpenTDB without exposing API keys) with client-side PokéAPI, GitHub API, TheMealDB, Chess.com, and local JS datasets (`public/js/data/`).
- **Seeded Friend Challenges** — Deterministic PRNG (`createSeededRng`) in Blitz mode for shareable challenge URLs.

---

## Mobile & Phone Compatibility

- **Responsive Phone Layouts (360px–430px+)** — Adaptive `hub-grid`, compact HUD pills/controls below 420px–480px, `min-width: 0` grid blowout guards, and `env(safe-area-inset-*)` padding for notched devices.
- **Touch-Friendly Controls** — `touch-action: manipulation` on buttons, links, and inputs, `touch-action: none` on canvas games, ≥44px tap targets on dropdown items/code lines, and optional `navigator.vibrate` haptics.
- **Virtual-Keyboard Viewport Stability** — Every page configures `interactive-widget=overlays-content` in its `<meta name="viewport">`, locks decorative background layers (`#ambient-bg`, `#bg-stage`, `#fx-vignette`) to a width-locked `--stable-vh` (`initMobileKeyboardStability()` in `public/js/core.js`), enforces `16px` input font sizes on coarse/mobile viewports to prevent iOS Safari auto-zoom, and restores scroll position cleanly on blur so the screen never jumps when the virtual keyboard opens or closes.

---

## Tech Stack

- **Frontend:** Static HTML5, CSS3, and modular ES6+ JavaScript (`public/`) with HTML5 Canvas and Web Audio API.
- **Backend / API Proxies:** Cloudflare Pages Functions (`functions/api/`) for TMDB (`movies`, `tv`, `cartoons`), AniList (`anime`), iTunes (`music`), and OpenTDB (`trivia`).
- **Hosting:** Cloudflare Pages (`https://minigames-ik3.pages.dev`).

---

## Run Locally

1. **Static preview (curated & direct-API modes):**
   Serve the `public/` directory with any static file server (ES modules require HTTP rather than `file://`):
   ```bash
   npx serve public
   ```
   *(Or `python -m http.server 8080 --directory public`)*

2. **Full-stack local dev with Cloudflare Pages Functions (`/api/*` routes):**
   ```bash
   npx wrangler pages dev public
   ```
   Configure TMDB API keys via Wrangler environment variables/secrets when testing TMDB-backed `movies`, `tv`, and `cartoons` endpoints locally.