![Pawlice Officer, a black cat investigating a website launch](assets/share.png)

# Pawlice Officer

Review a website before launch with your coding agent. Get a prioritized list of findings with locations, evidence and follow-up steps.

[Install the pack](INSTALL.md) · [Download nine skills](pawlice-officer-1.0.0.zip) · [Audit guide](skills/pawlice-officer/references/checks.md) · [Meet Kitty](https://tharidul.github.io/kitty-ui-designs/) · [Kitty on GitHub](https://github.com/tharidul/kitty-ui-designs)

## Try the site

Open `index.html` directly or serve this directory locally with `python3 -m http.server 8080 --bind 127.0.0.1` and visit [the local site](http://127.0.0.1:8080/). No build step, account or API key is required.

Browse 32 cases, compare the problem and correction, review the evidence and copy the focused prompt. Direct links use the check ID, such as `#case-CHK-14`.

## Choose a command

Use the dollar prefix in Codex and the slash prefix in compatible agents. Start with a local project that you control.

| Command | Example request |
| --- | --- |
| `$pawlice-officer` | Review this release against all 32 checks. We sell subscriptions in Germany. |
| `$pawlice-privacy` | Compare consent choices with storage and analytics. |
| `$pawlice-legal` | Compare advertised fees, renewals and checkout totals. |
| `$pawlice-security` | Review session configuration and redacted response headers. |
| `$pawlice-accessibility` | Check CHK-14 for the delivery address label. |
| `$pawlice-performance` | Review our mobile field measurements and image loading. |
| `$pawlice-seo` | Compare production indexing rules with preview settings. |
| `$pawlice-help` | Show all commands and examples. |
| `$pawlice-fix` | Fix only the reviewed CHK-14 delivery label and recheck it. |

Reviews are read-only. A full report accounts for every check, including inapplicable items. A focused report omits the overall launch verdict. Missing evidence requires manual review. Only a separate explicit request after the report can authorize local edits. See the [workflow](skills/pawlice-officer/SKILL.md) and [security notes](SECURITY.md).

## Privacy

The site has no tracking scripts. Hosting providers may log requests. External references have their own policies.

## Build and test

Run from the repository root with Python 3.10+ and Node 20+.

```sh
python3 scripts/package_release.py
python3 tests/release.py
node tests/browser.cjs
```

The last test needs Playwright Core and a local Chromium browser. Install playwright-core in a temporary test environment, set NODE_PATH to its node_modules and set CHROME to the browser executable. The other tests use only built-in modules. The [local launch review](AUDIT.md) tracks remaining manual checks.

Bricolage Grotesque and DM Sans are bundled under the [SIL Open Font License](assets/OFL.txt). The officer, badge and case illustrations are local SVG artwork.
