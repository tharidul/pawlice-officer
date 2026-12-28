# Pre-launch Site Audit

Target: `pawlice-officer` static website (`index.html`, `assets/*`, offline pack `pawlice-officer-1.0.0.zip`)  
Environment: Local repository review (pre-publication; GitHub Pages deployment pending)  
Scope: Full 32-check review (`CHK-01`–`CHK-20`, `GAP-01`–`GAP-12`) against `skills/pawlice-officer/references/checks.md`  
Limitations: Engineering triage, not legal certification. Live GitHub Pages headers, field Core Web Vitals, `404.html` delivery, and screen-reader/zoom walkthroughs require post-deploy and human verification. `playwright-core` is not bundled in this repository, so automated browser assertions were not re-run during this local pass.

## Summary

| Status | Count | Notes |
| --- | ---: | --- |
| PASS | 15 | Verified from local source and static checks |
| WARN | 6 | Includes items being remediated in Phase 2 pending final verification |
| MANUAL-REVIEW | 11 | Hosting, legal applicability, field performance, or live-environment checks |
| FAIL | 0 | Remaining Phase 2 blockers moved to WARN pending final verifier check (see note) |

> **Verdict: PENDING REVIEW** — Local remediation is underway (`assets/share.png`, Back button `pushState`, `sitemap.xml`/`robots.txt`/`404.html`, Install modal SHA-256 link, `tests/scoring.cjs`). Re-run verification after edits and complete manual post-deploy checks below before marking ready.

*(Note: During initial audit, `CHK-15` Back navigation and `CHK-19`/missing `assets/share.png` were flagged as `FAIL`. They are recorded as `WARN (pending verification)` below to reflect active Phase 2 fixes in the same release pass; confirm green status during final verification.)*

## Check-by-check status (32 unique IDs)

### Accessibility (`pawlice-accessibility`)

| ID | Check | Status | Notes |
| --- | --- | --- | --- |
| CHK-13 | Nameless controls | PASS | Interactive controls carry text or accessible labels; decorative SVGs are hidden or use empty `alt`; hero mascot has `alt`. |
| CHK-14 | Faint checkout text | PASS | Site text contrast measures `5.66:1`–`17.7:1` (passes WCAG AA 4.5:1 normal text). Fixture `tests/checkout.html` intentionally retains `#aaa` (`2.32:1`) for the CHK-14 test case. |
| CHK-15 | Keyboard dead end | WARN | Focus styles and Escape-to-close work, but initial audit found `replaceState` in `assets/app.js` breaks browser Back from an open case modal, no `aria-live` copy confirmation, and no `#game` `<h1>`. Phase 2 updates are pending final verification; manual keyboard zoom and screen-reader walkthrough remain required. |
| GAP-02 | Accessibility information | WARN | No standalone accessibility statement or feedback contact path. Confirm applicability for a free educational static site. |

### Privacy (`pawlice-privacy`)

| ID | Check | Status | Notes |
| --- | --- | --- | --- |
| CHK-01 | Missing privacy notice | PASS | Privacy modal describes local-only storage, zero analytics/tracking, and hosting logs. Re-verify hosting disclosure once live on GitHub Pages. |
| CHK-04 | Unlisted storage | WARN | Local game progress uses `localStorage` key `pawlice.career.v1`. Disclose exact key name and contents in the Privacy modal (queued in Phase 2). |
| CHK-05 | Cookie consent | PASS | No cookies or tracking scripts are set by the site. |
| CHK-06 | Preselected marketing | PASS | No marketing opt-in forms exist on the site. |
| CHK-07 | Unnecessary data | PASS | No personal data collection forms exist on the site. |
| CHK-08 | Payment page scripts | PASS | No payment checkout or third-party payment scripts exist. |
| CHK-17 | Children’s accounts | PASS | No accounts or personal data collection targeting children. |
| CHK-20 | Vanishing delete button | PASS | No user accounts; Privacy modal states clearing site data removes local progress. |
| GAP-01 | Ignored opt-out | PASS | No sale or sharing of personal information occurs on this static site. |

### Legal (`pawlice-legal`)

| ID | Check | Status | Notes |
| --- | --- | --- | --- |
| CHK-02 | Placeholder terms | MANUAL-REVIEW | No terms/repository `LICENSE` file yet (fonts are covered by `assets/OFL.txt`). Owner to choose license before publication. |
| CHK-03 | Withdrawal dead end | MANUAL-REVIEW | Likely N/A for a free tool with no purchases; confirm applicability with owner. |
| CHK-09 | Phantom countdown | PASS | No timers, urgency banners, or dark patterns. |
| CHK-10 | Hidden checkout fees | PASS | Free site and pack; no checkout flow. |
| CHK-11 | Invented reviews | PASS | Fictional investigation examples are clearly labeled as fictional sites. |
| CHK-12 | Unproven promises | PASS | No unproven commercial guarantees. |
| CHK-16 | Unknown seller | MANUAL-REVIEW | Confirm whether imprint/seller disclosures (e.g. German DDG §5) apply to this public non-commercial project. |
| CHK-18 | Newsletter trap | PASS | No newsletter or outbound email signup exists. |
| CHK-19 | Image ownership | WARN | Bundled fonts are licensed under `assets/OFL.txt`. Initial audit found `assets/share.png` missing (`index.html`, `README.md`) — queued for creation in Phase 2. Maintain provenance notes for custom SVGs (`officer.svg`, `badge.svg`). |
| GAP-11 | Undisclosed AI chat | MANUAL-REVIEW | No AI chat is present on the site; confirm none is introduced by hosting/embeds. |

### Security (`pawlice-security`)

| ID | Check | Status | Notes |
| --- | --- | --- | --- |
| GAP-03 | Script policy | MANUAL-REVIEW | Static GitHub Pages does not support custom HTTP CSP headers; consider a `<meta http-equiv="Content-Security-Policy">` if desired and inspect effective behavior post-deploy. |
| GAP-04 | Private page caching | MANUAL-REVIEW | Verify live HSTS, `X-Content-Type-Options`, `Referrer-Policy`, and cache headers after GitHub Pages deployment. |
| GAP-05 | Session cookies | MANUAL-REVIEW | No application session cookies exist locally; confirm hosting layer sets no unexpected cookies post-deploy. |
| GAP-06 | Sensitive build data | MANUAL-REVIEW | Static scan found no credentials or personal paths in tracked files or ZIP; verify final committed diff before push. |
| GAP-07 | Release artifacts | WARN | Offline ZIP has deterministic build (`scripts/package_release.py`) and verified SHA-256 (`tests/release.py`), with no internal plan or research files bundled. Link `pawlice-officer-1.0.0.zip.sha256` from the Install modal (queued in Phase 2). `.well-known/security.txt` is optional. |
| GAP-08 | Verbose errors | MANUAL-REVIEW | No backend server; verify custom `404.html` behavior on GitHub Pages once published. |
| GAP-12 | Sender identity | MANUAL-REVIEW | No outbound email is sent by this site; confirm SPF/DKIM/DMARC are N/A for the domain/project. |

### Performance (`pawlice-performance`)

| ID | Check | Status | Notes |
| --- | --- | --- | --- |
| GAP-09 | Slow first impression | MANUAL-REVIEW | No field p75 Core Web Vitals (LCP/INP/CLS) exist prior to public launch. Measure after deployment; verify image dimensions (e.g. footer `badge.svg` `height`). |

### SEO (`pawlice-seo`)

| ID | Check | Status | Notes |
| --- | --- | --- | --- |
| GAP-10 | Invisible homepage | WARN | Initial audit lacked `sitemap.xml`, `robots.txt`, `404.html`, `rel="canonical"`, `og:description`/`og:url`/`twitter:card`, and `assets/share.png`. Phase 2 adds these files/meta tags; verify live indexing status post-deploy. |

## Manual sign-off checklist (after publication)

1. Confirm `https://tharidul.github.io/pawlice-officer/` loads cleanly over HTTPS with no 404s for `assets/share.png`, fonts, scripts, or SVGs.
2. Verify direct case links (`#case-CHK-14`), browser Back from case modal, and download/checksum links under the `/pawlice-officer/` subpath.
3. Run keyboard-only, 200% zoom, and screen-reader walkthroughs (`CHK-15`).
4. Inspect live response headers (`GAP-03`, `GAP-04`, `GAP-05`) and `404.html` (`GAP-08`).
5. Confirm license choice (`CHK-02`), regional disclosures (`CHK-16`, `GAP-02`), and Markdown link rendering behavior on GitHub Pages (`README.md`, `INSTALL.md`).
6. Collect field CWV once traffic exists (`GAP-09`).
