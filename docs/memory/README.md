# Project memory — published snapshot

Dated snapshot of the agent's working memory for this repo, refreshed wholesale when memory changes. Credential-bearing notes are withheld by policy (none existed at this snapshot).

**Snapshot date: 2026-12-13** — open work and pre-deploy blockers are tracked in [../tracker.md](../tracker.md), not in memory.

- [design-system-delaire.md](design-system-delaire.md) — the current design (mirrors delaire.co.za): measured values, font stand-ins, layout footguns, and an audit of what each photo really shows
- [site-facts.md](site-facts.md) — the only property facts the site may state, what is banned, and the owner's scope decisions; enforced by `tests/content-check.mjs`
- [qa-screenshot-harness.md](qa-screenshot-harness.md) — the committed content test, the `.qa/` Playwright checks, and which screenshot tools are unreliable on this machine
- [live-host-deployment.md](live-host-deployment.md) — the live GoDaddy host: manual uploads, the file-permissions 403 footgun, missing files returning 500, and how to probe without tripping the bot challenge
- [sibling-repos.md](sibling-repos.md) — the other Pax repos on this machine: paxranch-core is the booking platform; the facts conflict was resolved in Dec 2026
