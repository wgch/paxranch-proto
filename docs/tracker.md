# Pax Ranch — tracker

_Last updated 2026-12-13._ Deployment is a manual upload through GoDaddy cPanel; nothing in this repo deploys. "Deployed" below means live on paxranch.com. Host behaviour and the upload checklist are in [docs/memory/live-host-deployment.md](memory/live-host-deployment.md); the facts the site may state are in [docs/memory/site-facts.md](memory/site-facts.md).

## Open

### Waiting on the owner
- **Review the Delaire restyle + villa content locally** (branch `feat/delaire-villas`) before it is merged or uploaded.
- **Villa photography.** There are no photos of either villa, a pool, interiors, horse riding or quad biking. Those sections use honest estate shots or are text-only, marked `TODO: commissioned photography`.
- **Logo file.** The logo still reads "PAX RANCH HOUSE"; the brand is now "Pax Ranch". Kept by choice until a new file arrives.
- **Unconfirmed contact details still shown:** `stays@paxranch.com`, Instagram/TikTok `@paxranchhouse`, and the Google Maps link. Confirm or correct.
- **Exclusive Use:** the owner confirmed it is bookable (no price), but the user chose to leave it off the site for now. Revisit.
- **Dining and Journal** are hidden until real content exists. Their files still hold old claims (private chef, Boran cattle and so on) and must not be uploaded.
- **Which site goes live long-term?** `paxranch-core` is the new booking platform. Whether this site stays as the marketing site is still the owner's call.

### Before the next upload
- Run `node tests/content-check.mjs` and the permissions check in the memory note. Upload only the public files: the 8 pages, `shared.css`, `site.js`, `enquiry.js`, `enquiry.php`, `.htaccess`, `sitemap.xml`, `robots.txt`, `images/`, the favicons. Not `dining.html`, `journal.html`, `project-brief.md`, `docs/`, `tests/`, `.qa/`, `.claude/`.
- `.htaccess` now has redirects (farmhouses → villas 301; dining/journal → home 302). Spot-check them on the live host after uploading; local preview ignores `.htaccess`.
- `enquiry.php` changed (brand name, reply wording, "Villa" label). PHP isn't installed on this Mac, so it hasn't been linted. Lint it on the host or send one test enquiry after the upload.

### Other
- On the live host, missing files return HTTP 500 instead of 404. That hurts SEO. The fix is a working `ErrorDocument 404`, which needs checking against the server's configuration.
- Unused files: `images/quote-band.jpg`, `images/logo/pax-badge.svg` and the old house photos (`house-cottage-*`, `house-main-1..5`). `house-main-exterior.jpg` is still used: it shows the stables. Remove them, or keep them deliberately.
- The live `index.html` matches no git commit. After the next deploy, the live site should match a known commit.

## Done
- **2026-12-13: Delaire restyle + owner-confirmed content** (branch `feat/delaire-villas`; PR pending owner review; **not deployed**).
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
