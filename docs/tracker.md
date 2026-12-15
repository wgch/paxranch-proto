# Pax Ranch — tracker

_Last updated 2026-12-13._ Deployment is a manual upload through GoDaddy cPanel; nothing in this repo deploys. "Deployed" below means live on paxranch.com. Host behaviour and the upload checklist are in [docs/memory/live-host-deployment.md](memory/live-host-deployment.md); the facts the site may state are in [docs/memory/site-facts.md](memory/site-facts.md).

## Open

### Waiting on the owner (SEO audit, 2026-12-13)
- **Google Business Profile.** The site's Maps link opens a Google listing called **"Pax Ranch House"**, with its pin about 3.8 km from the coordinates in the site's structured data (pin at -0.48877, 36.35283; JSON-LD has -0.5006, 36.3206).
  - Owner to claim the listing, rename it "Pax Ranch", set a lodging category, and confirm which location is right. Google only allows a lodging listing if there are on-site staff.
  - Then update `geo` in index.html.
- **Googlebot vs the bot challenge.** In Google Search Console, run URL Inspection → Live test on the home page and one villa page. If Google sees the "One moment, please…" challenge instead of the page, ask GoDaddy to allow verified crawlers.
- **Per-villa details, so the two villa pages stop being near-duplicates:**
  - photos of each villa: exterior, pool, living room, master suite
  - the views from each and where each sits on the estate
  - layout: storeys, bathrooms, beds
  - interior character
  - outdoor spaces
  - maximum guests per villa
  - whether both villas can be booked together for one group
- **Location wording:** can we say "near Lake Naivasha" (no distances)?
- **Villa photography.** There are no photos of either villa, a pool, interiors, horse riding or quad biking. Those sections use honest estate shots or are text-only, marked `TODO: commissioned photography`.
- `favicon.ico` still has the old art, though modern browsers use the new SVG favicon. Regenerate the `.ico` when a tool is available. The old logo PNGs in `images/logo/` are now unused.
- **Unconfirmed contact details still shown:** `stays@paxranch.com`, Instagram/TikTok `@paxranchhouse`, and the Google Maps link. Confirm or correct.
- **Exclusive Use:** the owner confirmed it is bookable (no price), but the user chose to leave it off the site for now. Revisit.
- **Dining and Journal** are hidden until real content exists. Their files still hold old claims (private chef, Boran cattle and so on) and must not be uploaded.
- **Which site goes live long-term?** `paxranch-core` is the new booking platform. Whether this site stays as the marketing site is still the owner's call.

### Before the next upload
- Build the zip from a commit, not from loose files. The script is `.qa/build-deploy-zip.sh <ref>` (not committed yet). It stores no Unix permissions, so the server applies its own defaults.
- Run `node tests/content-check.mjs` and the permissions check in the memory note. Upload only the public files: the 8 pages, `shared.css`, `site.js`, `enquiry.js`, `enquiry.php`, `.htaccess`, `sitemap.xml`, `robots.txt`, `images/`, the favicons. Not `dining.html`, `journal.html`, `project-brief.md`, `docs/`, `tests/`, `.qa/`, `.claude/`.
- `.htaccess` now has redirects (farmhouses → villas 301; dining/journal → home 302). Spot-check them on the live host after uploading; local preview ignores `.htaccess`.

### Other
- **The custom 404 page isn't served.** Missing URLs correctly return **404** (verified 2026-12-15), but with the host's plain "404 Not Found" body, not `404.html`. Something at server level overrides `ErrorDocument`. That's fine for SEO (the status is what counts) but bad for visitors. Ask GoDaddy support why `ErrorDocument 404 /404.html` in `.htaccess` is ignored.
- **GoDaddy injects a monitoring script into every page.** Every HTML page gets a `tccl.min.js` script from `img1.wsimg.com`, added after `</body>` ("Monitoring performance… to opt out, contact web hosting support"). It's an extra third-party script on every page view, undisclosed. Consider opting out via GoDaddy support.
- Spot-check the redirects on the live host: `/farmhouses.html` → Villas, `/dining.html` and `/journal.html` → home. Not yet verified after the 2026-12-13 upload.
- On the live host, missing files return HTTP 500 instead of 404. That hurts SEO. The fix is a working `ErrorDocument 404`, which needs checking against the server's configuration.
- Unused files: `images/quote-band.jpg`, `images/logo/pax-badge.svg` and the old house photos (`house-cottage-*`, `house-main-1..5`). `house-main-exterior.jpg` is still used: it shows the stables. Remove them, or keep them deliberately.

## Done
- **2026-12-15: SEO release and new logo verified LIVE.** The live site matches commit `414eefa` byte for byte, apart from GoDaddy's injected script. Checked in a real browser:
  - villa pages served, with their canonical, H1 and valid JSON-LD;
  - missing URLs return 404;
  - `http://www.paxranch.com/…` → `https://paxranch.com/…`;
  - `/index.html` and `/farmhouses.html` redirect;
  - gzip is on.
  Logo PR #15 merged. SEO PR #16 was closed by accident: merging #15 deleted its base branch. It was re-opened as a new PR against `main` and merged.
- **2026-12-13: SEO release** (branch `feat/seo-villa-pages`).
  - New pages: `villa-caritas.html` and `villa-gaudium.html`, in Delaire's lodge-page layout, with Accommodation/Offer/Breadcrumb JSON-LD. `villas.html` is now an overview with a card for each villa.
  - Titles, descriptions and H1s rewritten for search. JSON-LD added: WebSite, a fuller LodgingBusiness, breadcrumbs on every page.
  - Hero photos are now real `<img>`/`<picture>` with `fetchpriority`. Recompressed via `scripts/optimize-images.sh` (heroes 0.8–1.6 MB → 0.2–0.5 MB desktop, 70–250 KB mobile).
  - Gallery is static HTML with real alt text. 1200×630 preview images.
  - `404.html` with `ErrorDocument`; https/www/index.html canonical redirects; gzip and caching.
  - Sitemap lastmod; contrast raised to AA.
  - `tests/content-check.mjs` now also checks titles, descriptions, H1s, canonicals, JSON-LD, img alt/size and the sitemap. Fails on the previous version (94 problems), passes here.
- **2026-12-13: enquiry form fixed on the live site.** The server had no complete `.env` next to `enquiry.php`, so every enquiry returned "Email service is not configured". The form had probably never sent an email before. The owner uploaded `.env` to `public_html` and confirmed a test enquiry works.
- **2026-12-13: Delaire restyle + owner-confirmed content: DEPLOYED.** PR #14, merged. The owner uploaded the zip built from commit `3e8d07b`, so the live site now matches a known commit; later commits on the PR were docs only.
  - New design system.
  - "Pax Ranch" brand.
  - Farmhouses page → Villas.
  - Villa Caritas and Villa Gaudium at USD 1,000 per night.
  - Mirror houses shown as coming Q1 2027.
  - Booking by email, with KES and USD accepted.
  - Phone, chef claims, capacities, Exclusive Use, newsletter, invented press and testimonial all removed.
  - New regression test `tests/content-check.mjs`, proven fail-on-old.
  - This also removed the earlier blockers: press placeholders, newsletter, placeholder phone, the stale May–June calendar, and the Legal link.
- **2026-12-08: property-facts conflict** between this repo and `paxranch-core`. Resolved by the owner's confirmations on 2026-12-13.
- **2026-09-28: live 403 on `booking.html` / `contact.html` fixed.** The owner reset file permissions in cPanel. PR #11, #12.
- **PRs #1–#10 (Collection in the Wild redesign):** merged to `main`, never deployed, and now superseded by the Delaire restyle.
