---
name: sibling-repos
description: "Other Pax repos on this machine — paxranch-core is the active booking platform; booking/payment/guest-form work belongs there, not here"
metadata:
  node_type: memory
  type: project
  originSessionId: ca52226e-4a4f-43c3-8159-744a6ebb4d0c
  modified: 2026-12-08T18:38:03.820Z
---

**This repo (paxranch-proto) is the static marketing site only** — enquiry-first, no booking checkout, no payments. Checked 2026-12-08: no guest-details step, no "Pay in" section, no M-Pesa anywhere in it.

**Sibling repos in `/Users/blackair/repos`** (as of 2026-12-08):
- **paxranch-core** (github.com/wgch/paxranch-core) — the active Pax Ranch **booking platform**: its own CLAUDE.md calls it a "direct-booking site + staff dashboard", with a Paystack backend (M-Pesa / Airtel Money / card). Merged PRs as recently as 2026-12-08, several parallel worktrees under `.claude/worktrees/`. Its booking-flow designs live in `docs/design/` (Claude Design canvases `*.dc.html` + `prototype/index.html`) — **untracked in git** as of 2026-12-08. Any request about a booking form, guest details, payment options or the staff dashboard belongs there.
- **paxranch-web** — NOT a git repo; a Nuxt port of an *older* copy of this prototype (8 pages, no gallery/enquiry), last touched 2026-08-13. Stale; don't treat it as current.
- paxmanormuthaiga-web (github.com/wgch/paxmanor-web) — a different property (Pax Manor, Muthaiga). Unrelated.

**Open conflict (unresolved):** paxranch-core describes the property as two villas, **Villa Caritas and Villa Gaudium** (3 bedrooms each, private pool, fireplace) plus Exclusive Use. This prototype describes **The Main House (5 bedrooms) and The Cottage (4 bedrooms)** with its own rates. They can't both be right; ask the owner which is current before editing property facts or deploying this site.

**Why:** on 2026-12-08 a peer session asked this session to change a booking form that only exists in paxranch-core; finding that out took a cross-repo search. And if paxranch-core's site replaces this one, the pre-deploy work in `docs/tracker.md` may be moot.
**How to apply:** route booking/payment/dashboard requests to paxranch-core (or the session working in it); before investing in deploying this prototype, confirm with the owner whether it is still the site that goes live. See [[live-host-deployment]].
