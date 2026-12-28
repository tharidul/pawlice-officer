# Pawlice Officer 2.1.0 site review

**Pending review.** This is a local review of the public landing page, the library, the error page and the download. It does not cover production headers, actual visitor measurements or legal sign-off. A pass applies only to the evidence shown. A missing feature is excluded from the result.

The release tests checked the ZIP and both installation layouts. The browser tests checked all 85 cards, illustrations and source links locally. These tests do not verify third-party availability or prove that another website passes.

## Results

- **PASS** — 7
- **WARN** — 0
- **FAIL** — 0
- **N/A** — 45
- **MANUAL-REVIEW** — 33

Start with the active host settings and the data the host keeps. Then check live page responses, the final release files and real visitor measurements. Repeat the relevant checks after each change.

The [saved observations](tests/site-sample.json) reproduce these counts with the offline reviewer. Review these notes again if the site changes. The [guide](skills/pawlice-officer/references/checks.md) gives the scope, method and source for each ID.

## Security

| Check | Status | Evidence or next step |
| --- | --- | --- |
| GAP-05 · Sign-in cookies have too little protection | N/A | There is no sign-in or application session. |
| GAP-03 · The site warns about code but lets it run | MANUAL-REVIEW | No policy in the HTML. Inspect actual hosting policy and agree on the intended restrictions. |
| GAP-04 · A shared system can save private pages | N/A | There are no private account pages. |
| GAP-06 · A secret appears in public code | MANUAL-REVIEW | Get the final public build inventory and a redacted review of what it contains. |
| GAP-07 · Internal files go live by mistake | MANUAL-REVIEW | The ZIP allowlist passed. Compare the entire published site with the release plan separately. |
| GAP-08 · Error messages show private details | MANUAL-REVIEW | 404.html has a recovery link. Confirm the actual hosted response and other error pages. |
| GAP-12 · Email recipients cannot verify the sender | N/A | No outgoing email system. |
| SEC-01 · Visitors stay on an insecure page | MANUAL-REVIEW | Get the host’s redirect record for the public HTTP address. |
| SEC-02 · A secure page loads insecure files | MANUAL-REVIEW | The local page references local assets. Confirm the final HTTPS request timeline. |
| SEC-03 · The browser forgets to use HTTPS | MANUAL-REVIEW | Confirm HTTPS policy and the actual HSTS response. |
| SEC-04 · The browser can guess a file’s type | MANUAL-REVIEW | Check the hosted script and stylesheet response types and nosniff settings. |
| SEC-05 · Other sites can frame a private screen | N/A | There is no sensitive screen or protected action. |
| SEC-06 · A link gives away a private address | N/A | Search text stays out of the URL. Check IDs are public. |
| SEC-07 · The session stays the same after sign-in | N/A | No sign-in process. |
| SEC-08 · Signing out leaves a session open | N/A | No server login session to close. |
| SEC-09 · Idle accounts stay signed in too long | N/A | There are no idle login sessions. |
| SEC-10 · Reset links work more than once | N/A | No passwords or reset links. |
| SEC-11 · The server skips a permission check | N/A | No protected actions or user roles. |
| SEC-12 · Uploads go straight into public storage | N/A | No file uploads. |
| SEC-13 · Logs keep private sign-in details | N/A | No sign-in events. |

## Privacy

| Check | Status | Evidence or next step |
| --- | --- | --- |
| CHK-05 · Ad cookies start before permission | N/A | No ad tags or ad cookie consent flow in index.html or assets/app.js. |
| CHK-01 · The privacy link is broken | MANUAL-REVIEW | The Privacy dialog mentions hosting logs. Confirm who handles requests, locations and retention before a privacy sign-off. |
| CHK-04 · The privacy notice leaves out a cookie | MANUAL-REVIEW | No storage calls in the library scripts. Check hosted responses and UK scope. |
| CHK-06 · The site signs shoppers up for offers | N/A | No marketing form in index.html. |
| CHK-07 · A form asks for extra details | N/A | The search input filters in memory. There is no personal data form. |
| CHK-08 · Unknown code runs at checkout | N/A | There is no payment integration. |
| CHK-17 · Children’s posts start out public | N/A | There are no child accounts or public posting features. |
| CHK-20 · Delete only hides the profile | MANUAL-REVIEW | No accounts. Confirm whether any hosted personal data requires an erasure process. |
| GAP-01 · The site ignores a privacy choice | MANUAL-REVIEW | No sale or sharing integration in the site code. Confirm business scope and hosting arrangements. |
| PRV-01 · Changing a privacy choice is hard | N/A | No consent-based feature in the local app. |
| PRV-02 · Old records stay forever | MANUAL-REVIEW | Confirm the hosting provider’s retention schedule and sample cleanup records. |
| PRV-03 · A data request misses records | MANUAL-REVIEW | Ask the owner about scope and any access requests for hosted records. |
| PRV-04 · A corrected address changes back | N/A | The app holds no editable customer records or synced profiles. |
| PRV-05 · A data export is hard to reuse | N/A | The app has no account data export service or customer records. |
| PRV-06 · A privacy hold gets ignored | MANUAL-REVIEW | Confirm legal scope and any holds covering hosted records. |

## Search engines

| Check | Status | Evidence or next step |
| --- | --- | --- |
| GAP-10 · The home page tells search engines to skip it | MANUAL-REVIEW | index.html robots tags only · Missing or invalid fields header_noindex |
| SEO-01 · A public page returns an error | MANUAL-REVIEW | Check the final HTTP status for the deployed home page. |
| SEO-02 · A crawl rule blocks public pages | MANUAL-REVIEW | The local robots.txt allows crawling. Confirm the active file at the host root, outside the project path. |
| SEO-03 · A page points to the wrong main copy | MANUAL-REVIEW | The home page names itself. Confirm the hosted target can be indexed. |
| SEO-04 · Two signals name different main pages | MANUAL-REVIEW | The canonical link and sitemap agree. Check for a conflicting HTTP Link header. |
| SEO-05 · The sitemap uses short paths | PASS | sitemap.xml (0 incomplete locations) |
| SEO-06 · One sitemap is too big | PASS | sitemap.xml (URLs: 1, bytes: 220) |
| SEO-07 · A page has no title | PASS | index.html title (35 characters) |
| SEO-08 · Different products share a title | N/A | There is only one indexable HTML landing page in this sample. |
| SEO-09 · The search description is copied | PASS | index.html describes the five topics shown in assets/app.js. Only one public landing page. |
| SEO-10 · A menu item has no usable link | PASS | The skip link leads to #library. The header links to GitHub. The footer has href links to Kitty and the guide. |
| SEO-11 · Links give no clue where they go | PASS | The home page labels the guide, Kitty link and list of website checks by purpose. |
| SEO-12 · A public page has no way in | N/A | The home page is the entry page. Cards open as dialogs. |
| SEO-13 · A missing page looks successful | MANUAL-REVIEW | Check a saved missing-page response. The local 404.html filename cannot prove the server status. |
| SEO-14 · A permanent move looks temporary | N/A | There are no permanent page moves in the local release plan. |
| SEO-15 · The phone page leaves out main content | PASS | The same 85 records drive both layouts. Local Chrome rendered all ten pages at 360 and 1280 pixels. |
| SEO-16 · Language versions point only one way | N/A | English only. No hreflang groups. |
| SEO-17 · Search details disagree with the page | N/A | No structured data blocks on the landing page. |
| SEO-18 · Search engines miss product photos | N/A | The mascot and icons are illustrations. No individual product images are targeted for Google Images. |
| SEO-19 · Later results need a button click | N/A | The library pages are views of one document. The 85 dialogs are not separate search landing pages. |

## Site speed

| Check | Status | Evidence or next step |
| --- | --- | --- |
| GAP-09 · Visitors wait or see the page jump | MANUAL-REVIEW | Get real visitor LCP, INP and CLS by device. Local screenshots cannot supply these. |
| SPD-01 · The server takes time to respond | MANUAL-REVIEW | Get first-byte timings by region and device. |
| SPD-02 · The main image waits for scrolling | MANUAL-REVIEW | Identify the largest element in a deployed load recording. The hero image has no lazy loading attribute. |
| SPD-03 · The browser finds the main image late | MANUAL-REVIEW | Check the request start for the measured largest image. The mascot appears in the initial HTML. |
| SPD-04 · Photos push text down | MANUAL-REVIEW | The images have dimensions. Inspect a slow-load recording for actual shifts. |
| SPD-05 · A banner moves the page | N/A | There are no late advertising slots or banners. |
| SPD-06 · A long task blocks a tap | MANUAL-REVIEW | Inspect a trace of searching and opening a card for long tasks. |
| SPD-07 · A button takes too long to respond | MANUAL-REVIEW | Measure a filter change through the next paint. Browser test duration is a different metric. |
| SPD-08 · Phones download oversized photos | N/A | The page uses scalable SVG art without alternate sized photographs. |
| SPD-09 · Text files travel uncompressed | MANUAL-REVIEW | Compare encoding and transferred sizes for the hosted scripts and styles. |
| SPD-10 · Repeat visits download the same files | MANUAL-REVIEW | Compare two normal visits with browser caching enabled. |
| SPD-11 · Text stays hidden while a font loads | MANUAL-REVIEW | Record a cold load of the two local fonts. Check how quickly the headline appears. |
| SPD-12 · A video downloads before anyone plays it | N/A | No video on the page. |
| SPD-13 · A distant map loads right away | N/A | No embedded frames. |
| SPD-14 · The first page loads tools no one opened | MANUAL-REVIEW | Review startup coverage for the catalog and illustrations before deciding whether to split them. |

## Legal

| Check | Status | Evidence or next step |
| --- | --- | --- |
| CHK-10 · A fee appears at the last step | N/A | The ZIP is free. No payment screen exists. |
| CHK-02 · The terms still show sample text | N/A | No trial or subscription offer. |
| CHK-03 · Shoppers cannot cancel an eligible order | N/A | No customer contracts or orders in the site flow. |
| CHK-09 · The sale timer keeps restarting | N/A | No real promotion or countdown. The card is an example. |
| CHK-11 · Sample reviews look real | N/A | No customer testimonials. The examples in assets/cases.js describe sample reviews. |
| CHK-12 · A promise has no proof | N/A | No sales or earnings promises. |
| CHK-16 · Shoppers cannot tell who sells the product | N/A | No sale or seller checkout. General business disclosure duties are outside this sample. |
| CHK-18 · One-click unsubscribe is missing | N/A | No mailing list or outbound email. |
| CHK-19 · The team cannot trace a photo | MANUAL-REVIEW | Check rights for the original mascot, badge, card drawings and preview. The font license only covers fonts. |
| GAP-11 · An AI chat claims to be human | N/A | There is no chat service. Copying a prompt sends no message. |
| LAW-01 · A paid extra starts selected | N/A | The site sells no extras. |
| LAW-02 · The order button hides a charge | N/A | There is no payment button. |
| LAW-03 · A buyer gets no order record | N/A | The download places no order. |
| LAW-04 · A paid post hides the sponsor | N/A | There is no sponsored post in the local page. |
| LAW-05 · A sales email hides the sender’s address | N/A | No commercial email feature. |
