---
name: design-system-delaire
description: "Current design (Dec 2026) mirrors delaire.co.za — white/navy, Newsreader + Optima, square outlined buttons; supersedes the Collection in the Wild design"
metadata:
  node_type: memory
  type: project
  originSessionId: ca52226e-4a4f-43c3-8159-744a6ebb4d0c
  modified: 2026-12-13T12:48:17.891Z
---

**Since 2026-12-13 the site mirrors delaire.co.za as it is today** (owner request), replacing the Collection-in-the-Wild design of Aug 2026 (ornamental framed buttons, ivory/camel palette, logo plate — all gone). `shared.css` is the authority; its header comment records the values.

**Measured from Delaire (2026-12-13, via computed styles):** white pages; headings #333 in Chronicle Display weight 200 (licensed); body #767676 in Optima nova (licensed); navy #1F2A3F as the single accent; buttons are square, white with 1px navy border, 13px uppercase, 1px letter-spacing; header = logo centred, "Menu" left, "Book" right; sections = grey uppercase label → light serif heading → text → outlined button → large photo, separated by hairlines. Delaire's site sits behind an age gate ("legal drinking age") — the user has to click through it; don't attest it for them.

**Our stand-ins:** headings `Newsreader` (light, display optical size) for Chronicle; body `Optima` (ships with macOS/iOS) → `Belleza` (Google) → Candara fallback. Don't self-host Delaire's fonts, logo, photos or copy — mirror the style only.

**Footguns found while building it:**
- Header grid must be `minmax(0,1fr) auto minmax(0,1fr)`; plain `1fr auto 1fr` lets a wide Enquire button stretch its column and pushes the logo off-centre on mobile.
- The home hero photo (`hero-home.jpg`) has the horse emblem dead centre on the stables gable; a centred title covers it. Home hero uses `.hero.low` (title in the lower third).
- An `<img src="">` placeholder (gallery lightbox) counts as a broken image and can re-request the page — leave `src` off until it's set.

**Photo audit (what images really show — don't caption them otherwise):** `estate-farm.jpg`, `home-ranch.jpg`, gallery-21/22 = **Ankole cattle**; `house-main-exterior.jpg`, `hero-home.jpg`, gallery-01/10 = the **stables** (horse emblem on gable), not a house; gallery-05..08, `hero-booking.jpg` = entrance gate + PAX sign; `experience-farm.jpg`, gallery-19/20 = **sheep** (not confirmed — don't feature); gallery-24..27 = estate aerials. **There are no photos of either villa, a pool, interiors, horse riding or quad biking** — villa sections are text-led and the gaps carry `<!-- TODO: commissioned photography -->`.

**Logo:** the PNG still reads "PAX RANCH HOUSE". Owner decision 2026-12-13: the logo will read **"PAX RANCH"** (shield + horse + water, "HOUSE" dropped). The Pax Ranch Core design session is redrawing it and will show the owner a side-by-side first. Until the approved file arrives (PaxRanch Core will send its path), keep the current PNG and never edit its lettering yourself. A redrawn horse was rejected in Aug 2026. When it arrives, swap `images/logo/pax-logo-transparent-500.png` in the header, footer and enquiry mini-header, then rebuild the deploy zip. Text uses "Pax Ranch" everywhere (enforced by `tests/content-check.mjs`).

See [[site-facts]] for what the copy may say, [[live-host-deployment]] for shipping.
