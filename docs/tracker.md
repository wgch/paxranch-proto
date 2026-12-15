# Pax Ranch — tracker

_Last updated 2026-12-13._ Deployment is a manual upload through GoDaddy cPanel; nothing in this repo deploys. "Deployed" below means live on paxranch.com. Host behaviour and the upload checklist are in [docs/memory/live-host-deployment.md](memory/live-host-deployment.md); the facts the site may state are in [docs/memory/site-facts.md](memory/site-facts.md).

## Open

### Waiting on the owner
- **Villa photography.** There are no photos of either villa, a pool, interiors, horse riding or quad biking. Those sections use honest estate shots or are text-only, marked `TODO: commissioned photography`.
- **New logo (v2, "PAX RANCH") awaiting owner preview.** It's on branch `feat/pax-ranch-logo` and not yet uploaded. The live site still shows the "PAX RANCH HOUSE" logo until this zip goes up.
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
- Spot-check the redirects on the live host: `/farmhouses.html` → Villas, `/dining.html` and `/journal.html` → home. Not yet verified after the 2026-12-13 upload.
- On the live host, missing files return HTTP 500 instead of 404. That hurts SEO. The fix is a working `ErrorDocument 404`, which needs checking against the server's configuration.
- Unused files: `images/quote-band.jpg`, `images/logo/pax-badge.svg` and the old house photos (`house-cottage-*`, `house-main-1..5`). `house-main-exterior.jpg` is still used: it shows the stables. Remove them, or keep them deliberately.

## Done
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
