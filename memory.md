# Project Memory — Saumya Tours

> Shared work log + context for all AI agents (opencode · codex · agy).
> **New chat? Read this whole file first. Update it after every task.**

## Project snapshot
- Travel website | Location: /var/home/kythonlk/sam/saumya | Stack: Astro 7, Tailwind 4.

## Commands that matter
- Build: `npm run build`. No test script configured.
- Dev: `npm run dev -- --background`; manage with `astro dev status`, `astro dev logs`, `astro dev stop`.

## Current state (update me)
- Latest local build (2026-12-30): 14 supplied photos, 19 active guides, 12-destination directory, and six itinerary ideas. Dambadiva is temporarily disabled via src/lib/features.ts. Production deployment remains pending; no commits made. Contact stays +94760940677.
- Existing user change in src/lib/api.ts; preserve it.
- Two new branding PNGs supplied in project root.

## Work log

## Gotchas
- Do not commit unless explicitly requested.

## File map
- src/layouts/Layout.astro: shared header/footer and metadata.
- src/styles/global.css: shared theme.
- public/images: site imagery.

### 2026-11-16 — codex — Refresh branding from supplied images
- What: New full logo in responsive header/footer; swan favicon and Apple touch icon; orange, gold, cream and deep brown theme throughout pages, tour cards and inquiry form. Optimized supplied assets for web delivery.
- Files: src/layouts/Layout.astro, src/styles/global.css, src/components/TourCard.astro, src/pages/*.astro, src/pages/tour/[slug].astro, public/images/saumya-logo.png, public/favicon.png, public/apple-touch-icon.png.
- Verified: `npm run build` passed with live API (8 pages); `git diff --check` passed. No test script exists. Browser appearance not checked.

## Current state — latest
- Domain migrated to `https://saumyatours.com/` (`contact@saumyatours.com`, canonical tags, `dist/sitemap.xml`, `dist/robots.txt` active by default). `src/lib/api.ts` preserved.
- Mobile-friendly, passcode-gated Quote Portal live at `/quote-builder` (`PUBLIC_PORTAL_PASSWORD`, default `saumya2026`), with `Edit | Preview | Saved` mobile tabs, sticky bottom actions, `localStorage` saved quotes, and `#q=` shareable links.
- **Cloudflare live setup (account `5fcc92158e7bae1cc268ff4b03c28a77`, zone `saumyatours.com` `4bdd190e21338c2f68623601ee367639`):**
  - Email Routing enabled (`status: ready`) with rule `contact@saumyatours.com` → `kythonlk@gmail.com` (`a22fa5db4a254cd5b0f9335044bfa9c5`).
  - Email Sending enabled on `saumyatours.com` (`status: ready`, `cf-bounce.saumyatours.com` MX/SPF/DKIM configured).
  - Worker `saumya-quotes-mcp` deployed live at `https://saumya-quotes-mcp.kythonlk.workers.dev` (`/mcp` Open MCP for ChatGPT & Gemini + `/api/inquiry` website form emailer with `EMAIL` `send_email` binding to `kythonlk@gmail.com`).
  - Website default `inquiryEndpoint` in `src/lib/site.ts` wired to `https://saumya-quotes-mcp.kythonlk.workers.dev/api/inquiry` (push/deploy site to Netlify to publish the website changes).
- Uncommitted local changes pending (`social/`, `quotes/`, `mcp-server/`, `src/`, `astro.config.mjs`, `scripts/`, `tests/`).

### 2026-12-11 — agy — Deployed Cloudflare Email Routing alias, Email Sending & `saumya-quotes-mcp` Worker
- What: Replaced placeholder null MX (`.`) and `v=spf1 -all` records on `saumyatours.com`, enabled Cloudflare Email Routing (`status: ready`), and created forwarding rule `contact@saumyatours.com -> kythonlk@gmail.com` (`kythonlk@gmail.com` already verified). Enabled Cloudflare Email Sending on `saumyatours.com` (`status: ready`, `cf-bounce.saumyatours.com` bounce/SPF/DKIM). Deployed `saumya-quotes-mcp` (`worker.mjs` + `core.mjs`) with `send_email` binding (`EMAIL` -> `kythonlk@gmail.com`) and enabled `workers.dev` at `https://saumya-quotes-mcp.kythonlk.workers.dev`. Wired `https://saumya-quotes-mcp.kythonlk.workers.dev/api/inquiry` as default `inquiryEndpoint` in `src/lib/site.ts` and `.env.example`, updated `mcp-server/README.md`, and added `**/api/inquiry` request-body assertions (mocked so tests don't spam Gmail) in `tests/site.spec.ts`.
- Files: `src/lib/site.ts`, `.env.example`, `mcp-server/README.md`, `tests/site.spec.ts`, `memory.md`.
- Verified: Live `GET /health` (`ok: true`), live `POST /mcp` (`tools/list` returned all 4 tools), live `POST /api/inquiry` (`delivered: true`, messageId `<aWGB59bSdWEoHIUV4zQEVfLzfrt6V4KlCkM6@saumyatours.com>`), `npm run check` (0 errors across 38 files), `npm run build` (27 pages), and `npm test` (8/8 Playwright tests passed including both `/api/inquiry` form POST assertions).

### 2026-12-11 — agy — `contact@saumyatours.com` email alias config & Cloudflare Worker website form emailer
- What: Switched default contact email to `contact@saumyatours.com` (`src/lib/site.ts`, `.env.example`, `mcp-server/core.mjs`). Added `POST /api/inquiry` to `mcp-server/worker.mjs` using Cloudflare Email Service `send_email` binding (`EMAIL`, restricted to `kythonlk@gmail.com` in `mcp-server/wrangler.jsonc` with `compatibility_date: 2026-12-11` and observability logs/traces enabled), formatting both `hire` and `inquiry` leads as clean HTML + plain text with a silent `company_website` honeypot. Wired `src/layouts/Layout.astro`, `src/scripts/site.ts`, `src/components/{InquiryForm,HirePlanner}.astro`, and `src/pages/privacy.astro` to post form fills to `PUBLIC_INQUIRY_ENDPOINT` in the background (`keepalive: true`) without interrupting the WhatsApp draft handoff. Documented exact `npx wrangler` Email Routing + Email Sending + deploy commands in `mcp-server/README.md`.
- Files: `src/lib/site.ts`, `.env.example`, `src/layouts/Layout.astro`, `src/scripts/site.ts`, `src/components/InquiryForm.astro`, `src/components/HirePlanner.astro`, `src/pages/privacy.astro`, `mcp-server/core.mjs`, `mcp-server/worker.mjs`, `mcp-server/wrangler.jsonc`, `mcp-server/README.md`.
- Verified: `npm run check` (0 errors, 0 warnings, 0 hints across 38 files), `npm run build` (27 static pages), unit test of `worker.mjs` `/api/inquiry` (verified `from: contact@saumyatours.com`, `to: kythonlk@gmail.com`, HTML+text, honeypot drop), and full Playwright suite (`npm test`: 8/8 passed across 360/768/1440px, 0 WCAG A/AA axe violations). Cloudflare MCP `whoami` confirmed `kythonlk@gmail.com` (`5fcc92158e7bae1cc268ff4b03c28a77`), but `execute` still returns HTTP 403 on `/zones`, `/workers/*`, and `/email/routing/addresses` until the Cloudflare plugin OAuth token is reconnected with Zone, Workers, and Email Routing scopes.

### 2026-12-11 — agy — Switch domain to `saumyatours.com`, mobile passcode Quote Portal & Open MCP server
- What: Migrated default `SITE_URL` to `https://saumyatours.com` (`astro.config.mjs`, `scripts/postbuild.mjs`, `src/lib/site.ts`, `.env.example`, `scripts/generate-instagram-post.mjs`) and email to `reservations@saumyatours.com` (keeping external `.gov.lk` / `airport.lk` official links intact); `robots.txt` now disallows `/quote-builder` and links `https://saumyatours.com/sitemap.xml`.
- What: Upgraded `/quote-builder` into a mobile-friendly passcode-protected Quote Portal (`PUBLIC_PORTAL_PASSWORD`, default `saumya2026`, `sessionStorage` unlock + Lock button), mobile `Edit | Preview | Saved` tab bar, sticky mobile bottom action bar (`Save | Print / PDF | WhatsApp`), `localStorage` saved quotes, and `#q=<base64url>` deep-link hydration.
- What: Created zero-dependency Open MCP server (`mcp-server/{core,http,stdio,worker}.mjs`, `wrangler.jsonc`, `README.md`) speaking MCP 2025-03-26 JSON-RPC 2.0 over Streamable HTTP and stdio, exposing `create_quote`, `list_fleet`, `list_tour_packages`, `format_whatsapp_quote` + `saumya://` resources for ChatGPT and Gemini connectors.
- Files: `astro.config.mjs`, `scripts/postbuild.mjs`, `scripts/generate-instagram-post.mjs`, `src/lib/site.ts`, `.env.example`, `package.json`, `src/pages/quote-builder.astro`, `src/scripts/quote-builder.ts`, `src/styles/global.css`, `mcp-server/{core.mjs,http.mjs,stdio.mjs,worker.mjs,wrangler.jsonc,README.md}`.
- Verified: `npm run check` (0 errors across 38 files), `npm run build` (27 pages + `sitemap.xml`/`robots.txt` verified for `https://saumyatours.com/`), HTTP & stdio MCP `initialize`/`tools/list`/`tools/call(create_quote)` verified end-to-end with mobile Quote Portal deep-link hydration & password gate (0 axe violations, 0 overflow), full Playwright suite (`8 passed` across 360/768/1440px), visual mobile screenshots reviewed.

### 2026-12-08 — agy — Suzuki Wagon R 8-day round-trip quotation PDF (`LKR 175,000`)
- What: Added `WAGONR_QUOTE_PRESET` to `/quote-builder` (`20–27 Dec 2026`, 2 passengers, `Suzuki Wagon R (AC)`, driver & fuel, `900 km` included, pickup & drop-off included, route `Colombo → Galle → Mirissa → Kataragama → Nuwara Eliya → Kandy → Sigiriya → Colombo`, `LKR 175,000`). Exported 1-page branded PDF at `quotes/saumya-quote-wagonr-20dec-27dec-2026.pdf`.
- Files: `src/pages/quote-builder.astro`, `src/scripts/quote-builder.ts`, `quotes/saumya-quote-wagonr-20dec-27dec-2026.pdf`.
- Verified: `npm run check` (0 errors/warnings/hints), `npm run build` (27 pages), visually checked printed 1-page A4 PDF (`/tmp/saumya-wagonr-quote-pdf.png`).

### 2026-12-08 — agy — South Coast 7-day Booking Confirmation PDF & Document Type in `/quote-builder`
- What: Added `Document type` (`Booking Confirmation` / `Quotation`) and the South Coast 7-day / 6-night preset to `/quote-builder` (`16–22 Dec 2026`, `Toyota KDH High Roof (AC)`, Matara 2n / Hiriketiya 2n / Weligama 2n + Airport pickup, return airport drop-off on 22 Dec & Galle Fort tour, `LKR 175,000` base up to `700 km` + `LKR 5,000` for water, parking & highway tickets = `LKR 180,000`, additional km at `LKR 110 / km`, Note block auto-hidden when blank). Exported 1-page branded PDF at `quotes/saumya-confirmation-south-coast-16dec-22dec-2026.pdf` (261 KB).
- Files: `src/pages/quote-builder.astro`, `src/scripts/quote-builder.ts`, `quotes/saumya-confirmation-south-coast-16dec-22dec-2026.pdf`.
- Verified: `npm run check` (0 errors/warnings/hints across 34 files), `npm run build` (27 pages), visually verified printed 1-page A4 confirmation PDF (`/tmp/saumya-confirm-south-coast-pdf.png`).

### 2026-11-25 — agy — Clean paper-style branded Quote Builder (`/quote-builder`) & Caravan E25 PDF quote
- What: Built a clean, classic business-letterhead Quote Builder page at `/quote-builder` (`noindex`, excluded from `sitemap.xml` in `scripts/postbuild.mjs`) with live editing for trip details, free-text vehicle & driver fields (no vehicle photos), editable day-by-day schedule rows, Included/Not Included lists, `Print / Save PDF` (`@media print` A4 letterhead), `Copy WhatsApp text`, and `Open in WhatsApp`. Pre-loaded and exported the 1-page branded PDF quotation (`quotes/saumya-quote-bachelor-trip-29nov-6dec-2026.pdf`, 267 KB) for the 29 Nov – 6 Dec 2026 8-day Sri Lanka trip (`Nissan Caravan E25 (AC)`, driver, fuel, parking tickets & expressway toll fees, `LKR 125,000`, excluding only hotels/villas/early check-in and meals/drinks/personal expenses/visa).
- Files: `src/pages/quote-builder.astro`, `src/scripts/quote-builder.ts`, `src/styles/global.css`, `scripts/postbuild.mjs`, `quotes/saumya-quote-bachelor-trip-29nov-6dec-2026.pdf`.
- Verified: `npm run check` (0 errors/warnings/hints across 34 files), `npm run build` (27 pages), `/quote-builder` WCAG A/AA axe check (0 violations), visual verification of desktop UI and printed 1-page A4 PDF (`/tmp/saumya-qb-clean-*.png`).

### 2026-11-25 — agy — Weekly Instagram post & story generator + Sri Lanka trips post
- What: Created a 15-week price-free rotating Instagram content calendar (`scripts/instagram-calendar.mjs`) and Playwright-powered creative generator (`scripts/generate-instagram-post.mjs`, npm script `npm run ig:post`) that renders branded 1080×1350 feed PNGs, 1080×1920 story PNGs, copy-ready `caption.txt`, and `post.json` metadata using Saumya Tours' real logo, photos, optional multilingual pill strip, and Sri Lankan tropical modernism palette. Generated 4 new documentary-style AI Sri Lanka destination photos (`social/assets/*.webp`), removed all LKR prices from all calendar slots, and added 3 dedicated multilingual vehicle-rental-with-driver/guide posts (`Sinhala, Tamil, English, Hindi, Malayalam, Thai`) using each real blurred-plate vehicle photo (`caravan-multilang-hire`, `sunlong-multilang-hire`, `amg-multilang-hire`).
- Files: `scripts/instagram-calendar.mjs`, `scripts/generate-instagram-post.mjs`, `package.json`, `social/assets/*.webp`, `social/instagram/2026-W48-{caravan-multilang-hire,sunlong-multilang-hire,amg-multilang-hire,ella-hill-country,galle-fort-coast,kandy-temple-heritage,tea-country-roadtrip,sri-lanka-wonders}/{post.png,story.png,caption.txt,post.json}`.
- Verified: Visually inspected all generated feed & story PNGs (including multilingual 6-language pill strips and real vehicle framing), `npm run check` (0 errors/warnings/hints), `npm run build` (26 pages).

### 2026-11-23 — agy — Add Sunlong 30-seat bus & real blurred-plate fleet photos
- What: Added Sunlong 30-Seater Coach (30 fixed seats, no jumping seats, on-board cool box) as the 3rd fleet vehicle alongside Nissan Caravan E25 and Mercedes-Benz AMG C-Class. Replaced fleet imagery with owner-supplied real photos of all 3 vehicles (Caravan E25 exterior + cabin + rear seats; Sunlong 30-seat exterior + interior + rear; Benz exterior + leather cabin + rear + boot) with all front and rear number plates heavily blurred for privacy and optimized to WebP (`public/images/fleet-*.webp`). Upgraded `FleetCards.astro` to a 3-column grid with interactive photo-view thumbnails on `/fleet` and expanded `HirePlanner` vehicle selector to 3 vehicles.
- Files: `src/lib/fleet.ts`, `src/components/FleetCards.astro`, `src/pages/{index,fleet,local-hires}.astro`, `src/layouts/Layout.astro`, `src/styles/global.css`, `src/scripts/site.ts`, `public/images/fleet-*.webp`, `public/images/credits.txt`.
- Verified: `npm run check` (0 errors/warnings/hints), `npm run build` (26 pages), `npm test` (8/8 Playwright + WCAG A/AA axe tests passed across 360/768/1440px), visual inspection of blurred plates and desktop/mobile screenshots (`/tmp/saumya-v4-*.png`).

### 2026-11-21 — agy — Prioritize local trips on homepage & realistic fleet photography
- What: Reordered homepage sections so Sri Lanka trip packages are Section 2 (local Sri Lanka trips first in the 2-column grid, followed by the Dambadiva horizontal spotlight) and Fleet is Section 3, followed by the Hire Quote Planner (Section 4) and Planning strip (Section 5). Generated natural documentary-style Sri Lankan DSLR photos for both fleet vehicles (white Nissan Caravan NV350 on Colombo-suburb pebble driveway; black Mercedes-Benz AMG C-Class outside a tropical-modernist courtyard), optimized to WebP (~200 KB each), integrated into `FleetCards.astro`, and removed unused `VehicleArt.astro`.
- Files: `src/pages/index.astro`, `src/pages/fleet.astro`, `src/components/FleetCards.astro`, `src/lib/fleet.ts`, `src/styles/global.css`, `public/images/{fleet-nissan-caravan.webp,fleet-amg-c-class.webp,credits.txt}`, deleted `src/components/VehicleArt.astro`.
- Verified: `npm run check` (0 errors/warnings/hints across 30 files), `npm run build` (26 pages), `npm test` (8/8 Playwright + WCAG A/AA axe tests passed across 360/768/1440px), visual review on `/tmp/saumya-v3-*.png`.

### 2026-11-21 — agy — Frontend-design refresh, declutter, and SEO upgrade
- What: Applied Anthropic's `frontend-design` skill (`/tmp/skills-use-6wexjr/frontend-design/SKILL.md`) to break out of generic cream/terracotta defaults into a Sri Lankan tropical modernism visual system (`Newsreader` + `Plus Jakarta Sans`, crisp white `#ffffff`, limestone `#f4f5f1`, deep Ceylon canopy `#102a22`, accessible saffron `#c24604`).
- What (Removed unwanted parts): Removed top announcement bar, decorative hero sunburst (`✺`), hero photo overlay card blocking Sigiriya's Lion Paws, generic yellow travel-strip platitudes, bloated duplicate homepage sections (9 sections streamlined to 5), pasted-on footer logo sticker box, appended `↗` button arrows, duplicate CSS rules, duplicate image error listener in `site.ts`, empty `tools/` dir, 8 unused legacy assets in `public/`, and 4 stale multi-MB raw PNGs in project root.
- What (UI & SEO): Fixed awkward 1-card Dambadiva orphan grid with a full-width horizontal spotlight card; upgraded `VehicleArt.astro` SVGs to architectural studio side profiles; redesigned `/news` text covers as canopy/limestone monographs; added `Journeys` (`/tours`) to main nav; tightened page `<title>` lengths to <60 chars; added `BreadcrumbList`, `FAQPage`, `Service`, `TouristTrip`, `ItemList`, and `CollectionPage` JSON-LD schemas; added per-page `og:image`/`og:type`; generated `og-cover.jpg` (1200×630) and swan `favicon.ico`; added `<lastmod>` to `scripts/postbuild.mjs`.
- Files: `src/styles/global.css`, `src/layouts/Layout.astro`, `src/scripts/site.ts`, `src/components/{VehicleArt,FleetCards,HirePlanner,TourCard,InquiryForm}.astro`, `src/pages/{index,local-hires,fleet,guides,dambadiva-tours,tours,about,contact,privacy,404}.astro`, `src/pages/tour/[slug].astro`, `src/pages/news/{index,[slug]}.astro`, `scripts/postbuild.mjs`, `public/favicon.ico`, `public/images/{og-cover.jpg,credits.txt}`.
- Verified: `npm run check` (0 errors, 0 warnings, 0 hints), `npm run build` (26 pages in 659ms), full Playwright test suite (`8 passed` across 360/768/1440px, 0 axe WCAG A/AA violations, all images verified, interactive filters/forms/checklists passing), visual inspection of desktop & mobile screenshots (`/tmp/saumya-v2-*.png`).

## Gotchas — build network
- Sandboxed build cannot reach tour API and uses fallback catalog (9 pages). Network-enabled build uses live catalog (8 pages).

### 2026-11-16 — codex — Rebuild the site for local hires and guided travel
- What: Executed requested `npx skills use "https://github.com/anthropics/skills" --skill "frontend-design"`; read complete output from /tmp/saumya-frontend-design-skill-network.txt (supporting files /tmp/skills-use-6wexjr/frontend-design). Rebuilt all pages with Fraunces/Manrope typography and orange/gold identity. New owner-provided new-logo.png/new-fav.png optimized as versioned web assets. Address updated to 82/4, 3rd Baptist Lane, Beddagane, Pita Kotte.
- What: Homepage prioritizes local hires. Added fleet (one Nissan Caravan, one Mercedes-Benz AMG C-Class), route/date/vehicle quote planner, guide arrangements, privacy, 404, 12 original sourced travel guides with search/topics/checklists/related articles. Fleet art is explicitly illustrative; specs and prices not invented.
- What: Replaced simulated success forms with actual WhatsApp draft handoff, native accessible dialog and mobile menu, fixed URL-aware tour filtering, removed unsupported ratings/accreditation/scarcity. Curated local image mapping fixes broken API uploads and irrelevant remote 404 photo. API client's existing user change preserved.
- Files: src/layouts, src/pages, src/components, src/scripts/site.ts, src/lib/{site,catalog,fleet,journal,travel-guides}.ts, src/styles/global.css, public branding and destination assets, scripts/postbuild.mjs, tests/site.spec.ts, playwright.config.ts, package files, README.md, .env.example.
- Verified: Production build 26 pages; Astro check 0 errors/warnings/hints; crawl checked 26 HTML pages and 31 internal targets, all HTTP 200. npm audit fix applied compatible security updates (0 vulnerabilities). Final expanded browser suite recorded below when complete.

## Current state — local hire release
- All website work is pending/uncommitted. Original src/lib/api.ts environment URL change preserved.
- Real production SITE_URL and phone/email confirmation are still needed before launch. Canonical/absolute social URLs and sitemap generation activate when SITE_URL is set at build time; domain is not guessed.
- WhatsApp requests require the visitor to press Send there. No server submission, payment, or booking confirmation.
- Guide source links and editorial planning advice are separated; no fabricated news feed. Photos of the actual fleet are not supplied; illustrated fleet cards say so.

## Commands — updated
- `npm run check`, `npm run build`, `npm test` (Playwright; serve production first with `npm run preview -- --host 127.0.0.1 --port 3005`).
- This host: `TEST_BASE_URL=http://localhost:3005 TEST_BROWSER_EXECUTABLE=/var/home/kythonlk/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome npm test`.
- `npm audit`; `npx astro dev --port 3003 --background`; manage Astro preview with `npx astro preview status/stop`.

## Gotchas — production checks
- API /uploads paths were remapped to missing /images assets; one remote Unsplash URL served an actual 404-themed photo. src/lib/catalog.ts now deliberately chooses relevant checked local covers by slug/country.
- Playwright version's expected browser may not be installed; TEST_BROWSER_EXECUTABLE selects an installed Chromium. Browser tests need elevated local-network/process permission in this environment.
- When checking images, force lazy images eager or scroll through each; a full-page screenshot alone can leave offscreen images unrequested. Disable Astro dev toolbar or use the production preview for accessibility tests.
- Use Playwright `toHaveTitle` for document titles; head title text locator produced empty text despite a valid browser title in this environment.
- Final verification: all 8 Playwright tests passed (all published content at 360/768/1440px, image loading, WCAG A/AA axe checks, menus/dialog, tour filtering/history, inquiry handoff, fleet selection, and 12-guide search/checklists). Conditional SITE_URL sitemap/robots generation passed with an isolated fixture. Production domain remains unset intentionally.
- Teardown: stopped the owned production preview at port 3005 after tests; visual review completed on desktop and mobile screenshots in /tmp/saumya-*.png.

### 2026-12-06 — codex — KDH south-coast transport quotation
- What: Created a separate branded A4 quotation for 16–22 December 2026 (7 days / 6 nights), Toyota KDH High Roof, LKR 175,000 including 700 km; excess distance LKR 110/km. Airport pickup, Matara 2 nights, Hiriketiya 2 nights, Weligama 2 nights; Galle Fort city tour provisionally on 21 Dec. Final drop-off and passenger count unconfirmed; no hotel pricing or unconfirmed expense inclusions invented.
- Files: quotes/saumya-quote-south-coast-kdh-16-22-dec-2026.{pdf,html,txt}; earlier undated 2026-12-06 draft retained separately. No website source changed.
- Verified: PDF is one A4 page; extracted text matches dates, itinerary, price and mileage; original layout rendered and inspected. `npm run check` passed (34 files, no diagnostics); build passed using fallback catalog, then network-enabled verification requested.
- Delivery: User requested Taildrop to 100.78.78.37 (online OnePlus Nord 5). Non-root Tailscale file transfer denied; sudo Taildrop transfer in progress.
- Delivery update: New requested target 100.120.173.47 is desktop-6nj7er3, offline (last seen about 27 minutes earlier); Tailscale ping timed out. Non-interactive sudo with a TTY confirms `sudo: a password is required`, so administrator authentication is needed to use Taildrop on the sender. No successful delivery confirmed. Network-enabled build passed (27 pages).

### 2026-12-06 — codex — Tailscale quotation download link
- What: At the user's request, started a file server bound only to this machine's Tailscale IP 100.99.168.111:8766. The served directory /tmp/saumya-quote-share contains only the dated quotation copy.
- Link: http://100.99.168.111:8766/saumya-quote-16-22-dec-2026.pdf
- Current service: Python http.server, retained exec session 79461; link needs the recipient on Tailscale and this computer/server running. No public internet publication or website source changes.

### 2026-12-09 — codex — South Coast and Hill Country draft quotation
- What: Branded draft for 17–27 December 2026 (month and year provisional), 11 days / 10 nights. Price, vehicle, passenger count and transfer details pending.
- Files: quotes/saumya-draft-quotation-17-27-dec-2026.pdf.
- Verified: One A4 page, visual inspection and extracted itinerary passed. `npm run build` produced 27 pages and `npm test` passed 8/8 against the existing preview on port 3005.

## Current state — draft quotation
- Draft PDF is in the untracked quotes directory. Existing preview on port 3005 remains running.

## Gotchas — PDF export
- Chromium PDF export failed inside the sandbox at Crashpad socket setup. Escalated headless export succeeded.

### 2026-12-09 — codex — Publish temporary quotation download
- What: Published the 17–27 December draft PDF at https://litter.catbox.moe/gjfka0.pdf for 72 hours.
- Files: Existing draft quotation PDF, memory.md.
- Verified: Public GET succeeded and downloaded PDF matched the original byte for byte.

### 2026-12-09 — codex — Verify quote builder link
- What: Located the quote builder on the running local preview.
- Files: memory.md.
- Verified: Local HTTP request returned the Saumya Tours Quote Builder page at http://127.0.0.1:3005/quote-builder/.

### 2026-12-26 — codex — Update website and video ad contact number
- What: Changed phone to +94760940677 and WhatsApp destination to 94760940677. Updated both 1080×1920 video ads, preserving their existing audio exactly; renderer now uses local audio rather than downloading music. Website changes are local and built, not deployed. Stopped the preview started for verification.
- Files: src/lib/site.ts, .env.example, mcp-server/core.mjs, scripts/generate-instagram-post.mjs, social/whatsapp-status/source/{ad.html,render.mjs}, social/whatsapp-status/saumya-tours-status{,-upbeat}.mp4.
- Verified: npm run check (39 files, no diagnostics), npm run build (27 pages), npm test (8/8 passed); browser assertions for contact text and WhatsApp URLs on home/contact/quote portal; visually inspected both exported closing frames; ffprobe verified dimensions/durations and extracted AAC hashes match original ads. node --check renderer and git diff --check passed.

## Gotchas — video export
- /tmp and project are different filesystems: renameSync from temporary render output raises EXDEV. Renderer stages a copy next to destination before renaming. Existing local MP4 with audio is required for full rendering; backups from this edit are in /tmp/saumya-contact-before.


### 2026-12-30 — codex — Supplied photos, real-destination guides and itinerary ideas
- What: Imported all 14 user-supplied photos as two responsive WebP sizes (~3 MB total), added theme-filtered `/travel-photos` gallery with keyboard/lightbox controls and focus restoration, and replaced prior Sigiriya homepage/catalog/guide imagery with the supplied garden approach photo. Crops have explicit focal points for tall images; full frames remain in the viewer. Only Horton Plains (readable sign) and Sigiriya (distinctive rock/gardens) receive exact photo-location labels; other viewpoints and marine species remain descriptive and unconfirmed.
- What: Added eight sourced guides (Nuwara Eliya/Gregory Lake, Horton Plains/Baker’s Falls, Hatton/Talawakelle, Mirissa, Weligama, Madu Ganga/Balapitiya, Hikkaduwa, responsible whale watching), `/destinations` linking 12 real places to guides/maps, and `/itineraries` plus six detailed route pages with overnight bases, optional activities, destination sources, related reading, filters, and context-filled quote inquiries. Routes are proposals without invented live availability or rates.
- Files: src/lib/{travel-photos,destination-guides,destinations,itineraries}.ts; src/components/{PhotoGallery,ItineraryCard}.astro; src/scripts/discovery.ts; src/pages/{travel-photos,destinations,itineraries/*}; shared homepage, journal/news, catalog, styles, navigation; public/images/travel/* and credits; tests/site.spec.ts; README.md.
- Verified: `npm run check` (51 files, zero errors/warnings/hints); production `npm run build` passed; `npm test -- --fully-parallel --workers=3` (11/11 passed across 360/768/1440px, axe WCAG A/AA, gallery filters/lightbox/keyboard, itinerary inquiry/overnight graph, and Dambadiva-off checks). Visual review on /tmp/saumya-new-*.png; internal-link and sitemap crawl passed before final feature-off verification and is refreshed below.

### 2026-12-30 — codex — Temporarily disable Dambadiva throughout public website
- What: Central reversible flag `siteFeatures.dambadiva = false` filters the catalog and guide collection, hides navigation/footer/homepage/guide offerings, and removes promotional metadata/copy. Retained overview produces a noindex redirect to `/tours`; individual Dambadiva tour and guide pages are no longer generated. Sitemap builder now skips all noindex and refresh-redirect documents. Source data and prior quotes retained.
- Files: src/lib/features.ts, catalog.ts, journal.ts; src/layouts/Layout.astro; src/pages/{dambadiva-tours,tours,index,guides,about,contact,news/index}.astro; scripts/postbuild.mjs; tests/site.spec.ts; README.md.
- Verified: Build produces 42 files/pages including the redirect and private quote portal; no Dambadiva promotion in generated public HTML except the retained redirect path. Sitemap excludes Dambadiva, disabled individual pages return 404, overview reaches `/tours`, and all 11 browser tests pass. 19 guides are public (20 source articles retained). No commits or deployment performed.

## Current state — December 30 content expansion
- Pending local changes include this task and pre-existing email/contact/quote/social work; preserve them. Site stays on the saumyatours.com configuration with +94760940677 contact. Deploy still required to update the live website.
- Verification preview started at 127.0.0.1:3005; stopped after final visual checks (see teardown below).

## Gotchas — content and browser checks
- Do not infer exact photo locations from similarity alone; photo captions and source information are separate from verified destination facts. No geotag or whale-species label was invented.
- A page using the shared `.cta-inner` gets text intended for a dark CTA. The gallery uses `.collection-cta` to keep correct contrast on the stone background.
- Inspect JSON-LD through node.textContent/JSON.parse; Playwright `hasText` on script nodes returned no match despite valid structured data.
- The expanded suite visits 40 public pages; run with `--fully-parallel --workers=3` on this host to avoid long serial execution. Live inquiry email calls remain mocked in tests.
- Final crawl after disabling Dambadiva: 42 generated HTML documents, 84 local page/asset targets all returned HTTP 200; new public routes appear in sitemap, quote portal and Dambadiva redirect do not. Only the legacy redirect document contains the Dambadiva path.
- Teardown/visual review: stopped the owned production preview on port 3005 after the 11 passing tests. Final desktop/mobile screenshots in /tmp/saumya-new-*.png reviewed. The first tall gallery image was also scrolled into view, decoded, and captured separately (/tmp/saumya-first-photo.png) to confirm its focal crop and loading; full-page offscreen screenshot composition alone can show an unpainted lazy image.

### 2026-12-30 — codex — Production deployment requested; Netlify access required
- What: Confirmed saumyatours.com is served by Netlify. Local Netlify config contains no authenticated user/token, project has no linked .netlify site, and browser runtime lists no available sessions. Found and suggested official Netlify plugin using plugin-management skill; deployment awaits account connection. No commit, push, or deployment made.
- Files: memory.md only; existing 42-document production dist retained.
- Verified: Live homepage HTTP 200 with Netlify server headers; git diff --check clean. Prior release verification remains 11/11 browser tests plus successful build/check.

### 2026-12-30 — codex — Prepare website release for requested Git push
- What: User requested git push; prepare release commit on main containing website content, supplied optimized photos, contact/email/quote portal changes and supporting source scripts. Personal identity image, archives, quote PDFs, and social exports remain unstaged/local. Remote main confirmed at c969f00 before release.
- Verified: Existing unchanged release passed check/build and all 11 browser tests; git diff --check clean. Push/deployment result recorded after completion.
