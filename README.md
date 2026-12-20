# website

Public website for [FRC Team 3748 Ragnarok Robotics](https://ragnarokrobotics.org) at Mt. Hebron High School in Ellicott City, MD. Built with Bootstrap 5 and a dark theme with Ragnarok gold accents.

## Overview

A static multi-page site covering team info, FRC game recaps, competition results, galleries, sponsorship, and team merchandise. Several pages include password-protected sections backed by the `mth-authorization` Cloud Function. Live competition data is pulled from the FIRST Inspires API via `mth-first-proxy`. Galleries are served from Google Drive via `mth-image-provider`.

## Pages

| File | Description |
|---|---|
| `index.html` | Home / landing page |
| `about.html` | Team history and mission |
| `team-members.html` | Roster |
| `first-inspires.html` | About the FIRST Inspires program |
| `2027-game.html` | 2027 FRC season overview (BIOCORE; placeholder until Kickoff) |
| `2026-game.html` | 2026 FRC season overview |
| `2026-district-rankings.html` | 2026 FCH district rankings (live, with loading spinner) |
| `2026-pasadena-results.html` | 2026 Pasadena event results |
| `2026-severn-results.html` | 2026 Severn Run event results |
| `2026-dcmp-results.html` | 2026 FIRST Chesapeake District Championship results |
| `2026-battle-of-baltimore-results.html` | 2026 Battle o' Baltimore off-season event results |
| `2025-game.html` | 2025 FRC season overview |
| `2025-severn-results.html` | 2025 CHS District Severn event results |
| `2025-alexandria-results.html` | 2025 CHS District Alexandria VA event results |
| `2025-dcmp-results.html` | 2025 FIRST Chesapeake District Championship results |
| `2025-worlds-results.html` | 2025 FIRST Championship (Milstein Division) results |
| `2024-game.html` | 2024 FRC season overview |
| `2024-severn-results.html` | 2024 CHS District Severn event results |
| `2024-owings-mills-results.html` | 2024 CHS District Owings Mills event results |
| `gallery-2026-season.html` | 2026 season gallery |
| `gallery-2026-dcmp.html` | 2026 FCH District Championship gallery |
| `gallery-2026-pasadena-competition.html` | 2026 Pasadena competition gallery |
| `gallery-2026-severn-competition.html` | 2026 Severn competition gallery |
| `gallery-2026-homecoming-parade.html` | 2026 Homecoming parade gallery |
| `gallery-stjohnslane-stem-night.html` | St. John's Lane STEM night gallery |
| `gallery-2025-season.html` | 2025 season gallery |
| `gallery-2025-battle-of-baltimore.html` | 2025 Battle of Baltimore gallery |
| `2026-dcmp-trip.html` | FCH District Championship trip logistics (password-protected) |
| `sponsors.html` | Current sponsors |
| `Sponsorship-opportunities.html` | Sponsorship prospectus |
| `order-tshirt.html` | T-shirt order form |
| `contact-us.html` | Contact form |
| `template.html` | Page template for new pages |
| `404.html` | Not-found page |

## Shared Files

| File | Purpose |
|---|---|
| `assets/layout.js` | Site nav (including the DONATE and DUES buttons, which open the team's online payment pages in a new tab) and footer, injected on every page via `renderNav()` / `renderFooter()`; also holds the site version |
| `assets/gallery.js` | Gallery loader; each gallery page sets `data-folder` (Google Drive folder ID) and `data-alt` on its script tag |
| `assets/styles.css` | All site styles; section 9 has utility classes (`text-gold`, `panel-dark`, `label-caps`, etc.) to use instead of inline `style=""` attributes |
| `sitemap.xml` / `robots.txt` | Search engine sitemap and crawl rules; add new public pages to `sitemap.xml` |

## Tech Stack

- **Bootstrap 5** — layout and components
- **Font Awesome** — icons
- **Google Fonts** — Viking / Cinzel Decorative
- **Google Analytics** (`G-GL9Y0DFJPE`) + **PostHog** — analytics

## Cloud Function Dependencies

| Function | Purpose |
|---|---|
| [`mth-authorization`](https://github.com/mthragnarok/mth-authorization) | Password-validates protected page sections |
| [`mth-first-proxy`](https://github.com/mthragnarok/mth-first-proxy) | Proxies FIRST Inspires API for rankings and match data |
| [`mth-image-provider`](https://github.com/mthragnarok/mth-image-provider) | Serves paginated gallery images from Google Drive |
| [`mth-tshirt-order-email-processor`](https://github.com/mthragnarok/mth-tshirt-order-email-processor) | Processes t-shirt order form submissions |
| [`mth-inquiry-email-processor`](https://github.com/mthragnarok/mth-inquiry-email-processor) | Processes contact form submissions |

## Password-Protected Sections

Protected pages use SHA-256 client-side hashing (`crypto.subtle`) and call `mth-authorization` with a `serviceKey` and `passwordHash`. The function performs a constant-time comparison and sends a Mailgun alert on every auth attempt (success or failure).

## Local Development

No build step required. Serve the folder with any static file server (`npx serve .` serves clean URLs the same way Cloudflare does):

```bash
npx serve .
```

Pages are linked by clean URLs (`/about`, not `/about.html`), and the nav and footer use root-relative links, so opening an `.html` file straight from disk (`file://`) will not follow links correctly. The page files keep their `.html` names; Cloudflare redirects `/about.html` to `/about`.

## Hosting

The site is hosted on Cloudflare Workers static assets (Worker `ragnarok-website`, in the team's Cloudflare account), serving `ragnarokrobotics.org`. Cloudflare Workers Builds deploys every merge to `master`. `wrangler.jsonc` publishes the repository root, and `.assetsignore` keeps repo-only files (`CLAUDE.md`, `README.md`, the Technical Guide, `.github`, dotfiles) out of the published site. The Worker name in `wrangler.jsonc` must match the Worker in Cloudflare. GitHub Pages is no longer used, so there is no `CNAME` file.

## Versioning

All pages carry a shared version string in the footer (currently `v1.3.2-dev`). The footer is rendered from `assets/layout.js`, so a version bump changes `SITE_VERSION` in that file.

Pages link the shared assets without a version query string (`assets/styles.css`, `assets/layout.js`, `assets/gallery.js`). The Cloudflare Worker serves every file with `cache-control: public, max-age=0, must-revalidate` and an ETag, so browsers re-check on each visit and pick up a deploy straight away. No cache-busting number or manual cache purge is needed.

## Contributing

Changes go through a pull request into `master`. `.github/CODEOWNERS` makes `@rtrainer` the required reviewer for every file, so each pull request needs that approval before it can be merged. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full development and publishing process: branch naming, versions, commits, pull requests, review, merging, and rollback.
