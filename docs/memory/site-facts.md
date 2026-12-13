---
name: site-facts
description: "The only property facts the site may state (owner-confirmed Dec 2026), what is banned, and the owner's scope decisions; enforced by tests/content-check.mjs"
metadata:
  node_type: memory
  type: project
  originSessionId: ca52226e-4a4f-43c3-8159-744a6ebb4d0c
  modified: 2026-12-13T12:36:00.395Z
---

**Confirmed by the owner (8–13 Dec 2026, relayed by the PaxRanch Core session):**
- Brand is **"Pax Ranch"** (not "Pax Ranch House"). 30-acre estate in Gilgil, Kenya; the estate itself is the main attraction; serene and relaxing.
- Two villas, **Villa Caritas** and **Villa Gaudium**: five bedrooms each, en-suite master bedroom, private pool, fireplace; for families and groups. **USD 1,000 per villa per night.**
- Mirror houses **Serenitas, Bonitas, Fidelitas**: three smaller houses for couples/solo guests, **coming Q1 2027, not bookable**.
- Experiences: horse riding, quad biking, the estate's **Ankole** cattle (a feature, not the headline). Horse architecture at the entrance; horse emblem is the brand mark.
- Payment: KES or USD. Voice: a personal host ("we"), quiet luxury, no hype.

**Must NOT be stated** (unconfirmed or wrong): private chef/housekeeper; guest capacity per villa (was 6 with 3 bedrooms — owner now says 5 bedrooms, capacity unknown); phone numbers; policies, check-in times, response-time promises; any other figure. Old facts are retired: Main House / Cottage, 2,000 acres, Boran cattle, forty horses, walking safaris, day excursions, dining/chef copy.

**Owner/user decisions (2026-12-13), which override relayed requests:**
- **Exclusive Use stays off the site** — the user chose this even though the owner confirmed it is bookable. Re-raise if the owner pushes again; don't silently re-add.
- **Dining and Journal pages are hidden** (unlinked, out of the sitemap, 302 to `/` in `.htaccess`) until real content exists. Their files still contain old claims — never upload them.
- **Booking is by email** on this site: show the rate, say KES/USD accepted and details follow by email. No payment methods, no checkout, no price calculator (seasonal pricing may exist on the booking platform).
- Keep the current logo until a new file arrives.

**Still unconfirmed but kept:** `stays@paxranch.com`, the Instagram/TikTok handles `@paxranchhouse`, the Google Maps link. Ask the owner.

**How to apply:** any copy change must pass `node tests/content-check.mjs` (banned patterns + required facts + link/anchor + `?house=` deep-link checks). Add a fact to the test's REQUIRED list when the owner confirms one, and to BANNED when one is retired.
