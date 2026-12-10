# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start            # Start Express server (serves React build or public/ fallback)
npm run dev          # Same as start
npm run client:dev   # Start Vite dev server (port 5173, proxies /api to :3000)
npm run client:build # Build React app to client/dist/
npm run poi:warm     # Store the city pages' POIs in poi_cache (fresh rows skipped)
npm run seo:translate # English edition of the published 2-hour pages (see "Two languages")
```

Development workflow: run `npm start` in one terminal, `npm run client:dev` in another. Access via http://localhost:5173.

Production: run `npm run client:build`, then `npm start`. Access via http://localhost:3000.

## Environment Variables

Required in `.env`:
- `DATABASE_URL` — PostgreSQL connection string (e.g. `postgresql://user:pass@host/dbname`)

Optional:
- `LLM_API_KEY`, `LLM_API_BASE_URL`, `LLM_MODEL`, `LLM_FALLBACK_MODELS` — any OpenAI-compatible chat-completions provider, used only to write place descriptions for POIs not covered by Wikipedia. Recommended: Google Gemini free tier (`LLM_API_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/`). **Pin the model; do not use a `-latest` alias.** Gemini's free-tier quota is *per model* and the alias moves: `gemini-flash-latest` rolled onto `gemini-3.6-flash`, whose free tier is **20 requests a day**, so descriptions silently degraded to templates after twenty decks. Flash-Lite is the high-volume tier — `gemini-3.5-flash-lite` verified working 2026-08. The 2.5 family is listed by the models endpoint but answers "no longer available to new users". `LLM_FALLBACK_MODELS` (comma-separated) is tried in order on quota/rate-limit/retired-model errors, then legacy `NEBIUS_API_KEY` / `NEBIUS_API_BASE_URL` last — see `llmCandidates()`. Descriptions resolve in tiers: cache → Wikipedia extract → LLM → varied per-type templates, so **without any LLM key the app still works** (templates only).
- `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID`, `AUTH0_AUDIENCE` — enables Auth0 login (app works without these)
- `GOOGLE_PLACES_API_KEY` — the trip's places (nearby search, since 2026-12), Google photos/ratings/hours on POIs, the Restaurantes tab, and Google-quality city autocomplete (typo-tolerant, alt names); without it those degrade to Overpass places / Wikipedia images / 503 / Photon autocomplete
- `GOOGLE_PLACES_DAILY_BUDGET_USD` — daily in-memory spend cap for Google Places (default `6`)
- `ORS_API_KEY` — OpenRouteService key (free tier: 2000 directions/day); makes it the primary router for `/api/route`. Without it, routing falls back to community OSRM demo servers (no SLA)
- `OVERPASS_ENDPOINTS` — comma-separated Overpass instances in order of preference. Default:
  the main instance plus VK's (`maps.mail.ru`). `overpass.openstreetmap.fr` was the hedge until
  2026-12, when it went whitelist-only (403); kumi.systems / private.coffee answer with their
  database missing. Overpass is now the fallback behind Google, not the main source
- `CORS_ALLOWED_ORIGINS` — comma-separated allowed origins; unset means production + localhost
- `API_SPEND_SCOPE` — which `api_spend` row this process owns. **Set it to `local` when
  running locally**: the local `.env` points at the production database, so without it a dev
  run spends production's daily Google allowance
- `PORT` — defaults to `3000`

Client build-time (Vite, set in the build environment):
- `VITE_UMAMI_WEBSITE_ID` — enables Umami analytics (cookieless); without it analytics no-ops
- `VITE_UMAMI_SRC` — Umami script URL, defaults to `https://cloud.umami.is/script.js`
- `VITE_CIVITATIS_AID` — Civitatis affiliate id; enables the activities promo in the route view and on `/ciudad/*` SEO pages (the server also reads it, or `CIVITATIS_AID`, at runtime)
- `VITE_GYG_PARTNER_ID` — GetYourGuide partner id, same promo surfaces (server also reads `GYG_PARTNER_ID`). Since 2026-12-10 the site's own id (`QVUCY0S`, public: it is in every link) is the default in `affiliates.js` and `seoPages.js`, so the GetYourGuide promo is always on; the env vars only override it. Provider priority when both are set: Civitatis → GetYourGuide (Civitatis rejected the site in 2026-07)

## Architecture

Express backend (`server.js`) + React frontend (`client/`) built with Vite.

### Frontend (client/src/)
React 19 + Vite. Component-based with Context API for state management.

**Key directories** (verified against the tree — the UI is the explore deck, not the
original planner form; there is no `components/trip/`, no theme or transport selector, and
no `constants/themes`):
- `context/` — TripContext (generation + route pipeline), RoutesContext (saved routes, on
  the device only), SavedContext, ThemeContext, ToastContext
- `components/explore/` — **the main interface**: ExploreMode (the overlay that owns the
  flow), ExploreDeck (full-screen swipeable cards), DeckPlaceCard, DeckRestaurantCard,
  ExploreMap, ExploreSheet (bottom sheet for the built route), WalkMode, RestaurantStrip,
  SaveHeart, ActivityPromo
- `lib/walk.js` — walk mode's decisions, deliberately outside React: arrival radius per POI
  type (OSM gives centroids, so a park's is 90m and a building's 40m), the accuracy floor
  below which auto-advance stands down, the two-consecutive-fixes rule, and progress
  persistence. Tested in `test/walk.test.js`; **WalkMode itself holds no arrival logic**
- `components/hero/` — Hero (single CTA + "Restaurantes cerca" shortcut), CitySearch,
  CityPlanner, DistanceSlider, transportIcons
- `components/layout/` — Header, Footer (also holds the Privacy/Terms modals), BottomNav,
  TrustBand, Logo
- `components/saved/`, `components/trips/`, `components/profile/` — SavedView, SavedRoutes,
  ProfileView
- `components/carousel/` — InspirationCarousel (auto-scrolling infinite loop)
- `components/ui/` — Toast, Icon, ThemeToggle, ErrorBoundary
- `constants/` — transport, weather codes, inspiration examples, POI types
- `services/` — api.js (all fetch calls), analytics.js (Umami),
  affiliates.js

**Server-rendered content and `#root` (read before touching `client/index.html`):**
`createRoot(document.getElementById('root'))` replaces everything inside `#root` on
mount, so **anything that has to survive into the DOM Google indexes cannot live inside
`#root`.** It used to: the `/ciudad/*` pre-rendered block was injected there, so the
rendered DOM on all 48 city URLs was the homepage and the pages ranked for nothing for two
months. The block now goes into `<div id="seo-content">`, a sibling of `#root` filled by
`injectSeoContent()` (seoPages.js), and `CityLanding.jsx` adopts that markup into the React
tree on mount and removes the original — so the human reads exactly what the crawler
indexed, above the footer, with no second copy to keep in sync. The server also injects
`window.__CITY__`, which is how `App.jsx` knows to render the city landing instead of the
generic hero. `assertIndexPatterns()` guards the mount point at startup.
`CityLanding` opens with the city's Unsplash photo (`SEO_CITIES`), then lifts the block's
`<h1>` above the CTA — same text, still the only h1 on the page. On the 2-hour pages
`window.__CITY__.walk` carries the stops: the CTA opens them as a route, and
`WalkPreviewMap` draws them (non-draggable, so it can't trap page scroll; a tap opens the
route view). `/api/route` caches answers for 6h, so the preview and the route view after it
cost one ORS call between them.

The city pages cover Spain (28 cities) and, since 2026-11, Europe (12: Lisboa, Oporto, París,
Roma, Florencia, Venecia, Londres, Ámsterdam, Berlín, Praga, Viena, Budapest), each in Spanish and in English (see "Two languages").
A European entry in `cityData.js` / `constants/cities.js` sets `country`; without it
everything falls back to `'España'`, and the home grid groups by it. Adding a city: both
files (test/citiesParity.test.js enforces it), `cityDataEn.js` and the `en` field in
`constants/cities.js` (test/i18n.test.js), the link lists in `client/index.html` and
`client/en/index.html`, then `node scripts/generateSeoPages.js --city <slug> --type paseo-2h`
and `npm run seo:translate -- --city <slug>`. The European cities have
the landing and the 2-hour page only, no gastro page.

The 2-hour pages also carry practical detail built at render time from the stored stops
(`walkLegs`, `walkFaq` in seoPages.js): the walk from the previous stop, and an FAQ that
replaces the homepage's FAQPage JSON-LD. It is all arithmetic on coordinates — **no opening
hours, prices or "worth going inside"**, because nothing stored can back them up. Each stop's
photo and "Wikipedia" link come from its own article's Spanish version, resolved in the
background by `warmStopMedia()` (startup + daily, one request every 700 ms). **Never resolve
them inside the request**: six pages opened together drew a 429 from Wikimedia for every stop.

### Two languages: Spanish at the root, English under `/en/` (since 2026-11)
The language is the URL's, fixed per page load; there is no in-page switch, only a link to
the same page in the other language (`otherLanguageHref`).

| Spanish | English |
|---|---|
| `/` | `/en/` |
| `/ciudad/sevilla` | `/en/city/seville` |
| `/ciudad/sevilla/en-2-horas-a-pie` | `/en/city/seville/2-hour-walk` |
| `/privacidad`, `/terminos` | `/en/privacy`, `/en/terms` |
| `/r/<slug>` | `/en/r/<slug>` |

- **Templates.** Vite builds two entry pages sharing one bundle: `client/index.html` and
  `client/en/index.html` (a translated copy: head, JSON-LD, prerender block). The server
  builds every `/en/` page from `dist/en/index.html`. **A change to one template's head or
  prerender block has to be made in the other**; `assertIndexPatterns` checks both at startup.
- **Client strings.** `client/src/i18n/index.js`: the app reads `<html lang>` once.
  `t('texto en español')` is gettext-style, the Spanish string is the key and
  `i18n/en/*.js` hold the English. Long prose with markup uses `isEn ? … : …` instead, and the
  legal documents are separate components (`LegalDocsEn.jsx`). **Every new visible string
  goes through `t()` and gets an entry**: `test/i18n.test.js` fails otherwise. Links use
  `homePath()`, `cityPath(slug)`, `legalPath()`, `sharePath()`, never a hard-coded path.
  Numbers go through `lib/format.js` (decimal comma in Spanish, point in English).
- **API.** English pages send `?lang=en` on every call (`services/api.js`); `apiLang(req)`
  reads it and nothing else is recognised, because the value reaches cache keys. It selects
  the Wikipedia edition for descriptions (`wikipediaTitleIn`), the language the LLM is asked
  to write in, the English fallback templates, the geocoder's language and the error
  messages (`say(req, es, en)`). POI names stay local in both languages. Google's text
  search stays in Spanish on purpose: it exists to match names.
- **City pages.** `cityDataEn.js` is the English edition of `cityData.js`, keyed by the
  Spanish slug (which stays the id everywhere: database, client photo list,
  `window.__CITY__.slug`). `seoPagesEn.js` renders the English pages; it is a separate module
  on purpose, so the Spanish builders and their gates are untouched.
- **2-hour pages.** The English one is never generated: it is the published Spanish page
  translated by `npm run seo:translate` and stored as page type `paseo-2h-en`. Same stops,
  order, coordinates and distance; stop names are the title of each stop's own English
  Wikipedia article when it has one. **After regenerating a Spanish page, run
  `npm run seo:translate`** (it skips pages already newer than their original). There are no
  English gastro pages.
- **hreflang.** Both templates carry the pair for the two homes; `setAlternates` rewrites it
  on every page that exists in both languages and removes it elsewhere (gastro pages, shared
  routes, 404s, a 2-hour page not yet translated). `x-default` is the English URL.

### Backend (server.js)
- `randomtripgenerator.onrender.com` still serves a full copy of the site. **Do not redirect
  it by `req.hostname`**: on 2026-11-12 that looped the real domain for 4.5 hours, because
  behind Cloudflare the app sees an onrender.com hostname for both. `canonicalRedirectTarget`
  exists but is not mounted. **After any push, curl production pages before calling it done**
- Serves `client/dist/` (React build) if it exists, otherwise falls back to `public/`
- All API routes unchanged

### Request flow for trip generation
1. Frontend sends `GET /api/generate-trip?lat=&lng=&theme=&transport=&radius=`
2. Server reverse-geocodes via **Nominatim** (OpenStreetMap) → city name
3. Server gets the candidate places from `getSightPOIs`: **Google's nearby search first**
   (`getGooglePOIs`, `type=tourist_attraction`, ranked by prominence), Overpass when there is
   no key, the daily budget is spent, or Google finds fewer than 5 sights even 2.5× wider
   (it widens below 10: a short list puts every oddity Google files as an attraction on the
   deck — Bilbao's had a Christmas tree and a "Stranger Things" sewer grate).
   Since 2026-12-10, when every public Overpass instance on the list failed at once and the
   app answered 503 for every uncached area. `googleResultsToPOIs` drops tour sellers and
   shows (they file themselves as attractions), places under 50 reviews, closed ones,
   street addresses, mixed-script visitor labels, and second listings within 30 m. Google
   POIs carry their `place_id`, so `fetchPOIGoogleData` skips its text search for them, and
   rank in the deck by log10 of their review count (`poiNotability`). **Google's terms forbid
   storing them**: memory cache only (6h), never `poi_cache`. The deck keeps its
   best-scored cards, not the ones nearest the pin (that is how Sevilla lost its Cathedral).
   The Overpass path, as before, goes through `overpassQuery`,
   a hedged request across several instances (`OVERPASS_ENDPOINTS`): it fires the first and,
   if that hasn't answered in 2.5s, starts the next one alongside it and takes whichever
   replies. Two rules this code exists to enforce: `[timeout:N]` inside the query must stay
   GENEROUS (it's the point at which Overpass aborts our query and returns 504 — a low value
   manufactures the failure it looks like it prevents), and an upstream failure must never
   be flattened into an empty POI list. It throws `OverpassUnavailableError`, the handler
   answers 503, and stale cached POIs are served while an instance is down. Returning `[]`
   on failure is what made the app serve LLM-invented places for Madrid.
   POIs are cached twice: in memory (6h, lost on every deploy) and in Postgres
   (`poi_cache`, fresh for 30 days, served at any age when Overpass fails). The persistent
   one exists because on 2026-11-03 the main instance answered every query with "at
   capacity" and the only live one took 9–12s: the app failed for everyone except the
   areas it had already stored. `npm run poi:warm` fills it for every city page's own
   CTA request (city coordinates, 2 km walk); bump `POI_CACHE_VERSION` when the query
   or the POI mapping changes.
4. Server adds descriptions in tiers: **Wikipedia extract → LLM (Gemini/Nebius, OpenAI-compatible) → varied templates** (or a full LLM route if no Overpass data).
   The extract is always from **Spanish** Wikipedia: OSM's `wikipedia` tag names whatever
   language the mapper linked (23% of stored POIs: Catalan, Galician, Basque, English…), so
   `spanishWikipediaTitle` follows the article's `es` langlink, and with none the stop falls
   through to the LLM instead of showing another language
5. POIs sorted by nearest-neighbor algorithm, trimmed to fit max distance
6. Response includes `poiSource: 'google' | 'overpass' | 'llm'` flag
7. Frontend calculates route via `GET /api/route` → **OpenRouteService** (fallback: OSRM demos)
8. Frontend fetches weather via **Open-Meteo** API (free, no key)
9. Frontend renders on **Leaflet** map (react-leaflet). Tiles come from OpenStreetMap's own
   servers (`components/explore/osmTiles.js`, shared by every map), whose policy requires a
   Referer. **Never send `Referrer-Policy: no-referrer`** (helmet's default, overridden in
   server.js): from 2026-11 OSM answers a browser without a Referer with a 403 "Access
   blocked" image on every tile
10. The built route is saved on the device (`RoutesContext`)
11. **"Empezar el paseo"** opens WalkMode: a companion for the walk itself, not a navigator.
    It watches position only to notice arrival and hands each individual leg to Google Maps
    (`legDirectionsUrl`, one destination, no waypoints). Deliberately absent: turn-by-turn,
    re-routing, heading, wake lock — a web page has no background geolocation, and every
    re-route would spend ORS quota to do worse than the phone's own map app. The watch stops
    on `visibilitychange` and resumes on return, which is exactly the trip to Maps and back.
    It is also the only source of funnel data past `gmaps_opened`: `walk_started`,
    `walk_stop_reached` (`how`: auto/manual/skip), `walk_completed`, `gmaps_leg_opened`

### No accounts (sign-in removed 2026-11-14)
- The client has no sign-in at all: two saved routes from two accounts in eight months, and a
  login button that contradicted "sin registro". `AuthContext`, `services/trips.js`, the
  server sync in `SavedRoutes`/`TripContext` and `@auth0/auth0-spa-js` were deleted; routes
  live only in localStorage (`RoutesContext`). The header's "Sin registro" badge was removed too (2026-12-10, user's call)
- Backend unchanged and now unused by the client: `express-oauth2-jwt-bearer` still guards
  `/api/trips`, `GET /api/auth-config` still answers, and the `trips` table keeps the two
  old rows (the privacy text says they stay until their owner asks)
- Bringing it back means restoring those files from git history (before commit 40b00c8)

### API endpoints
| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| GET | `/api/health` | No | Liveness probe (Render healthcheck) |
| GET | `/api/auth-config` | No | Auth0 config for frontend |
| GET | `/api/generate-trip` | No | Generate trip via Overpass + LLM |
| GET | `/api/route` | No | Get route via OpenRouteService (fallback: OSRM) |
| GET | `/api/search-city` | No | City autocomplete via Google Places (fallback: Photon/Komoot) |
| GET | `/api/resolve-city` | No | Resolve a Google autocomplete `placeId` to lat/lng |
| POST | `/api/descriptions` | No | Backfill LLM descriptions for a fast deck |
| GET | `/api/restaurants` | No | Nearby restaurants via Google Places |
| GET | `/api/place-image` | No | Resolve a POI image (Google → Wikipedia), accepts optional `lat`/`lng` for geo-validation |
| POST | `/api/share` | No | Create a public share link for a route (rate-limited) |
| GET | `/api/share/:slug` | No | Fetch a shared route |
| POST | `/api/trips` | JWT | Save trip |
| GET | `/api/trips` | JWT | List user's trips |
| DELETE | `/api/trips/:id` | JWT | Delete trip (ownership verified) |

Shared routes are served as HTML at `/r/:slug` with per-route OG/meta tags injected into the built `index.html` (same pattern as `/ciudad/*` SEO pages). The frontend detects `/r/:slug` on load and opens the route view directly.

### Database (PostgreSQL via `pg`)
`trips` table: id (SERIAL PK), user_id (indexed), city, country, theme, transport_mode, origin_lat, origin_lng, places (JSON string), route_distance, route_duration, created_at. Connection via `DATABASE_URL` env var. SSL enabled in production.
Also `seo_pages`, `shared_trips`, `api_spend` and `poi_cache` (cache_key PK, pois JSONB, fetched_at; rows not refreshed in 180 days are pruned at startup) — all created idempotently in `database.js`.

### LLM prompt
Temperature 0.7 for descriptions, 0.85 for full routes. Random "variety seed" phrase from `VARIETY_SEEDS` array + theme-specific descriptions in `THEME_PROMPTS`. Dynamic radius hint based on user-selected max distance. Themes: classic, historical, gastro, cultural, nature, surprise.
