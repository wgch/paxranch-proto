---
name: live-host-deployment
description: paxranch.com is GoDaddy Apache behind a bot challenge; manual uploads; non-world-readable files 403; probing sensitive paths trips the challenge
metadata:
  node_type: memory
  type: project
  originSessionId: ca52226e-4a4f-43c3-8159-744a6ebb4d0c
  modified: 2026-12-15T06:13:11.919Z
---

**Live host:** paxranch.com is Apache on GoDaddy shared hosting, behind a bot-protection JavaScript challenge (page title "One moment, please…"). Production uploads are manual via cPanel. **Since 2026-12-13 the live site matches commit `3e8d07b`** (the Delaire redesign, PR #14). It was built with `.qa/build-deploy-zip.sh`, which uses `git archive`: the zip stores no Unix permissions, so extraction applies the server's defaults and the 600-permissions 403 can't recur. The May 2026 `paxranch-proto.zip` was the likely source of that 403.

**`.env` lives only on the server**, in `public_html` beside `enquiry.php`, with mode 0600 (PHP runs as the account user). It needs `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` and `STAFF_NOTIFY_EMAIL`. Deploy zips deliberately exclude it, and extracting never deletes it. Until 2026-12-13 the server had no complete `.env`, so every enquiry failed with "Email service is not configured". The form had probably never worked. cPanel hides dotfiles unless "Show Hidden Files" is on. If you get "could not send" after the config loads, check that the Resend sending domain is verified. Never read or relay the `.env` values; listing key names is fine. Separately, a **Vercel GitHub integration** (project `gichuwil/paxranch-proto`) builds a preview deployment for every PR. vercel[bot] comments on each PR with a link, first seen on PR #14, 2026-12-13. Those previews are a convenient way to show the owner a branch. They are not paxranch.com, and Vercel ignores `.htaccess` (redirects) and doesn't run `enquiry.php`. As of 2026-09-28 the live site is still the **pre-redesign** version (none of PRs #1–#10 is deployed), and the live `index.html` matched no git commit. Open pre-deploy blockers live in `docs/tracker.md`, not here. See [[design-system-citw]] for what the redesign contains.

**Footgun — Apache 403s any file that isn't world-readable.** On 2026-09-27 `booking.html`, `contact.html` and `project-brief.md` returned 403; all three were mode 600 in the local copy while every 644 file served fine. The owner reset permissions in cPanel on 2026-09-28 and both pages were verified live in a real browser — so owner-only permissions surviving the upload is the working explanation (never seen on the server directly).
- Before any upload this must print nothing: `find . \( -path ./.git -o -path ./.qa -o -name .env \) -prune -o \( -type d -not -perm -o+rx -o -type f -not -perm -o+r \) -print` (local `images/` was 700 with 41 photos at 600 until 2026-09-27 — it would have 403'd every image).
- Never upload internal files: `project-brief.md` (deleted from the server 2026-09-28), `docs/`, `.qa/`, `.claude/`, `.vercel/`, `images/gallery.zip`.

**How to verify the live site (works despite the bot challenge):** open paxranch.com in the built-in browser, then run `fetch()` from inside the page. Same-origin requests carry the challenge cookie and get real responses: status codes, headers, `redirect:'manual'` → `opaqueredirect`. To check a deploy matches a commit, compare each file's byte length with `git cat-file -s <sha>:<file>`.

**The host modifies pages:** GoDaddy appends a ~458-byte monitoring script (`img1.wsimg.com/traffic-assets/js/tccl.min.js`) after `</body>` on every HTML page. So live HTML is always 458 bytes larger than git, while CSS/XML/images match exactly. Opting out goes through GoDaddy support. Also, the host ignores `ErrorDocument 404 /404.html`: missing URLs return a correct 404 with its own plain body (verified 2026-12-15).

**Stacked PR footgun:** `gh pr merge --delete-branch` on a PR that another PR is based on CLOSES the dependent PR; GitHub only re-targets it when the branch is deleted from the web UI. On 2026-12-15 this closed #16. Merge stacked PRs bottom-up without `--delete-branch` (delete afterwards), or base both on `main`.

**Canonical-host redirects (added 2026-12-13, verified live 2026-12-15):** before then, `http://` and `www.` both served the full site with 200 (one paced request each). `.htaccess` now 301s both to `https://paxranch.com`, and `/index.html` to `/`. The rule relies on `%{HTTPS}`, which is safe only while Apache answers directly. If a proxy or CDN is ever put in front, it will loop. `ErrorDocument 404 /404.html` must be a local path; a full URL makes Apache return a 302. `404.html` uses root-relative URLs because it's served at any path.

**Google listing:** the footer's Maps link resolves to a Google place named "Pax Ranch House" at -0.48877, 36.35283. The JSON-LD geo (-0.5006, 36.3206) is about 3.8 km away. Don't "fix" the geo without the owner confirming the pin.

**Host behaviour:** a missing file returns **500, not 404**. So a 500 on a file you expect to exist means "not uploaded". `enquiry.php` is live: a GET returns `{"ok":false,"error":"Method not allowed"}` (405) before touching `.env` or sending anything — a safe liveness check. Don't test by submitting a form: that sends a real email.

**How to probe safely:** never burst-request sensitive paths (`/.env`, `/.git/…`). On 2026-09-27 that tripped the bot challenge for this Mac's IP — which is also the owner's IP — and from then on curl received the challenge page (HTTP 200, `utf-8`, ~7KB) for *every* path, so every later result was invalid. The tell is `utf-8` versus Apache's own `iso-8859-1` error pages. Verify in a real browser (it passes the JS challenge) or pace requests.

**Why:** the 403 broke the live Reserve and Contact flows, and conclusions drawn from challenge-page data (e.g. "robots.txt and enquiry.php are missing") were nearly reported as findings — the second one was false.
**How to apply:** before a deploy, run the permissions check and upload only public files; after it, spot-check pages in a real browser.
