![Pawlice Officer, a black cat investigating a website launch](assets/share.png)

# Pawlice Officer

Pawlice Officer helps you check a website before it goes live. Explore 85 examples, or ask your AI coding tool to check your project and show you what to fix first.

[Setup guide](INSTALL.md) · [Download the ZIP](pawlice-officer-2.1.0.zip) · [Technical details](skills/pawlice-officer/references/checks.md) · [Meet Kitty](https://tharidul.github.io/kitty-ui-designs/) · [Kitty on GitHub](https://github.com/tharidul/kitty-ui-designs)

Use Pawlice Officer for security, privacy, search engines (SEO), site speed and legal checks. For design and accessibility, use [Kitty UI Designs](https://tharidul.github.io/kitty-ui-designs/accessibility.html). Try `$kitty-audit accessibility checkout` after installing Kitty.

## What the checks cover

| Topic | Checks | Example |
| --- | ---: | --- |
| Security | 20 | Does signing out close the server session? |
| Privacy | 15 | Can someone change a cookie choice? |
| Search engines | 20 | Can Google reach each public page? |
| Site speed | 15 | Does a photo make the page jump? |
| Legal | 15 | Can shoppers see all required fees before paying? |

Each card includes an example, when to use the check, how to test it and a source. Confirm local law with a qualified reviewer. Speed targets help you investigate delays. A sample alone cannot prove a website is safe or meets every law.

## Try a check

Open `index.html` in your browser. You can read the examples without an account or an API key.

1. Search for “checkout” at the top of the page. Press `/` to jump to search with a keyboard.
2. Open **A fee appears at the last step**. Select **Example fix** to see how a store can explain the $7 fee.
3. Read **What to check**. For technical notes and a source, open **How to test**.

Choose **List view** to scan titles or **Grid view** to browse the illustrations. You can change views without losing your search or topic.

To share a check, copy its web address while it’s open. The address ends with the check ID, such as `#case-CHK-10`.

## Choose a command

Open a project you control. In Codex, type the command followed by your request. In Claude Code, replace the first `$` with `/`. For example, type `/pawlice-help` to see the list.

| Command | Example request |
| --- | --- |
| `$pawlice-help` | Show me all eight commands and how to use them. |
| `$pawlice-officer` | Run all 85 checks on my website. We sell subscriptions in Germany. |
| `$pawlice-privacy` | What does the site save when someone says no to cookies? |
| `$pawlice-legal` | Do the prices and renewal fees match what shoppers see at checkout? |
| `$pawlice-security` | Check how our site protects people who sign in. |
| `$pawlice-performance` | What makes our images load slowly on phones? |
| `$pawlice-seo` | Can search engines find our public pages? |
| `$pawlice-fix` | Fix only the broken privacy link we reviewed in CHK-01. Check it again. |

A review leaves your files unchanged. A full report covers all 85 checks and explains which ones do not apply. If you choose one topic, the report covers only that topic. It leaves out the overall launch decision.

If the tool lacks information, it tells you what to check yourself. Read the report before asking for a fix. Only a separate request after the review gives the tool permission to edit files.

Read the [review instructions](skills/pawlice-officer/SKILL.md) and [safety tips](SECURITY.md).

## Privacy

Your searches stay on the page. The site has no tracking scripts. The web host may record requests. Other sites have their own privacy policies.

## Run the site locally

Open `index.html` directly or run `python3 -m http.server 8080 --bind 127.0.0.1` in the project folder and visit [the local site](http://127.0.0.1:8080/).

## Check saved results

The optional [offline reviewer](COMMANDS.md#check-saved-results) compares measurements you supply with all 85 rules. It runs locally with Python 3.10 or newer. You can run this example from the repository folder.

```sh
python3 skills/pawlice-officer/scripts/review.py tests/site-sample.json
```

To collect a few checks from your own local files, replace the folder below. Choose a folder with a public home page named `index.html` and an uncompressed `sitemap.xml`. Save the output under a new name.

```sh
python3 scripts/static_evidence.py /path/to/public > local-sample.json
python3 skills/pawlice-officer/scripts/review.py local-sample.json
```

This reads the page title, search instructions and sitemap addresses, count and size. It cannot see live headers, real visitor speeds or business records. Add evidence for those separately. Leave anything you cannot confirm open for review.

## Build and test

Run from the repository root with Python 3.10+ and Node 20+.

```sh
python3 scripts/render_checks.py
python3 -m unittest discover -s tests
python3 scripts/package_release.py
python3 tests/release.py
node tests/browser.cjs
```

Edit [checks.json](skills/pawlice-officer/references/checks.json) first. The first command rebuilds both the card data and the guide. The rule tests use independent examples for every field, including limits and missing evidence. They test the offline rules. They cannot prove a coding assistant will collect the right facts.

The last test needs Playwright Core and a local Chromium browser. Install playwright-core in a temporary test environment, set NODE_PATH to its node_modules and set CHROME to the browser executable. The other tests use only built-in modules. The [local launch review](AUDIT.md) tracks remaining manual checks.

Bricolage Grotesque and DM Sans are bundled under the [SIL Open Font License](assets/OFL.txt). The officer, badge and case illustrations are local SVG artwork.
