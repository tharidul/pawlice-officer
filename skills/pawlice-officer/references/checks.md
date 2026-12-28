# Check guide

Source review • 28 December 2026. These examples illustrate risks. Confirm current regional applicability, exceptions and effective dates with the owner. Ask for human evidence where needed. See also [Gmail sender rules](https://support.google.com/a/answer/81126) for mail volume thresholds. For advisory matching use approved local inventory reports, installed versions and vendor remediation guidance.

Review scope by topic (28 December 2026; primary links listed on each check; effective dates and regional exceptions require owner/counsel verification):
- **accessibility** (`CHK-13`–`CHK-15`, `GAP-02`): W3C WCAG 2.2 criteria and EU Accessibility Act Directive (EU) 2019/882 scope/exemptions; manual AT/zoom testing required.
- **privacy** (`CHK-01`, `CHK-04`–`CHK-08`, `CHK-17`, `CHK-20`, `GAP-01`): GDPR, UK PECR, Google Consent Mode, PCI DSS scope, COPPA, and CCPA/GPC applicability.
- **legal** (`CHK-02`, `CHK-03`, `CHK-09`–`CHK-12`, `CHK-16`, `CHK-18`, `CHK-19`, `GAP-11`): EU Consumer Rights & Directive (EU) 2023/2673, FTC dark patterns/reviews/ads guidance, German DDG §5, RFC 8058, copyright provenance, and EU AI Act Article 50 disclosures.
- **security** (`GAP-03`–`GAP-08`, `GAP-12`): MDN `Set-Cookie`/CSP, OWASP secure headers/secrets/error handling, RFC 9116 `security.txt`, and Gmail sender authentication rules.
- **performance** (`GAP-09`): web.dev Core Web Vitals p75 field targets (LCP, INP, CLS).
- **seo** (`GAP-10`): Google Search crawling/indexing directives and production vs staging parity.

## accessibility

### CHK-14 • Faint checkout text

Measure the rendered 16px label. Contrast rises from 2.32 to 7.46. Check 4.5 for normal text and 3 for large text, in each theme. Exclude incidental decoration. [Source](https://www.w3.org/TR/WCAG22/)

Example — Delivery address · #aaa on white → Delivery address · #555 on white

### CHK-13 • Nameless controls

Inspect the accessibility tree and meaningful image alternatives. Decorative artwork can use empty alt. Avoid repeating adjacent text. [Source](https://www.w3.org/TR/WCAG22/)

Example — Cart button · no accessible name → Cart button · Open basket

### CHK-15 • Keyboard dead end

Walk the page by keyboard, including Escape, focus return, visible focus, target size and drag alternatives. Test zoom, forms and assistive technology manually before sign-off. [Source](https://www.w3.org/TR/WCAG22/)

Example — Tab → dialog → background → Tab → dialog → Close → launcher

### GAP-02 • Accessibility information

Determine whether the service is covered by applicable accessibility law and exemptions. Review accessibility information and feedback paths. A widget cannot establish conformance. [Source](https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng)

Example — Help → overlay only → Help → accessible service guide

## privacy

### CHK-05 • Cookie consent

In an opt-in setup compare fresh, reject, accept and revoke states. Inspect storage and network activity. For Google tags review defaults and updates for analytics_storage, ad_storage, ad_user_data and ad_personalization. Distinguish cookieless signals from stored identifiers. [Source](https://developers.google.com/tag-platform/security/guides/consent)

Example — On arrival → ads enabled → Until opt-in → ads disabled

### CHK-01 • Missing privacy notice

Follow the logged-out link and match collection, recipients, purposes, retention and contact information to actual flows. Ask the owner to resolve unconfirmed data use. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

Example — Footer → Privacy → 404 → Footer → Privacy → Public notice

### CHK-04 • Unlisted storage

Compare actual cookie and local storage lifetimes, purposes and vendors with the notice. Include a combined policy if it covers storage. [Source](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-comply-with-the-pecr-rules/)

Example — Notice · session only → Notice · session + analytics ID, 30 days

### CHK-06 • Preselected marketing

Where relying on consent, inspect the initial checkbox and stored choice. Separate marketing from messages needed to fulfill the order. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

Example — ☑ Send offers with my receipt → ☐ Send me optional offers

### CHK-07 • Unnecessary data

Trace required fields from form to database. Ask why each is necessary. A justified age check may change the outcome. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

Example — Newsletter · email + required birth date → Newsletter · email only

### CHK-08 • Payment page scripts

Compare the checkout script list with approvals, integrity controls and change monitoring. Establish payment integration and PCI scope with the provider before drawing conclusions. [Source](https://www.pcisecuritystandards.org/document_library/)

Example — Checkout · unknown tracking widget → Checkout · reviewed payment scripts only

### CHK-17 • Children’s accounts

Determine intended ages, jurisdiction and actual knowledge. Review parental notice, verified permissions, exceptions and retention with a specialist. Do not collect real child data. [Source](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)

Example — Kids club · public sharing by default → Kids club · sharing off pending review

### CHK-20 • Vanishing delete button

Trace the request through processors and backups without deleting anything. Distinguish documented retention duties from an abandoned queue. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

Example — Delete account → hides profile only → Deletion request → tracked review

### GAP-01 • Ignored opt-out

For covered California flows, trace the GPC signal through server and client to sale and sharing controls. Confirm applicability before marking a failure. [Source](https://oag.ca.gov/privacy/ccpa)

Example — Opt-out received → sale still enabled → Opt-out received → sale suppressed

## legal

### CHK-10 • Hidden checkout fees

Compare the advertised price with the final charge. Identify mandatory add-ons and explain variable shipping, taxes and renewals before commitment. [Source](https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng)

Example — Basket $24 → Pay $31 → Basket $24 + handling $7 → Pay $31

### CHK-02 • Placeholder terms

Follow links before signup. Compare renewal, cancellation and trader identity to the actual offer. Review whether terms apply to this service. [Source](https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng)

Example — Start trial → [COMPANY] terms → Start trial → current service terms

### CHK-03 • Withdrawal dead end

Check jurisdiction, product, exclusions, deadline and national implementation. For applicable EU online contracts review withdrawal access and durable confirmation. Distinguish statutory withdrawal from voluntary returns. [Source](https://eur-lex.europa.eu/eli/dir/2023/2673/oj/eng)

Example — Eligible order → contact us later → Eligible order → withdraw → confirm → receipt

### CHK-09 • Phantom countdown

Compare repeat visits with the campaign schedule. Look for pressure tactics, bundled extras and cancellation obstacles. Verify the underlying offer before flagging. [Source](https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf)

Example — Only 10 seconds left → resets on reload → Offer ends Friday at 18:00 UTC

### CHK-11 • Invented reviews

Trace testimonials to records and material connections. Exclude clearly marked demos. Static text alone does not prove fabrication. [Source](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers)

Example — Five stars · seeded sample in production → Verified purchase · disclosed incentive

### CHK-12 • Unproven promises

Request substantiation for measurable claims and compare the evidence to the audience and timeframe. Distinguish opinion from objective promises. [Source](https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business)

Example — Guaranteed to double revenue → Track monthly revenue

### CHK-16 • Unknown seller

For covered providers including German DDG section 5 cases, check identity, address, direct contact and applicable registration details. Confirm local obligations with counsel. [Source](https://www.gesetze-im-internet.de/ddg/__5.html)

Example — Contact → anonymous form → Contact → trader identity and address

### CHK-18 • Newsletter trap

Determine sender volume and recipient rules. For one-click mail check List-Unsubscribe HTTPS and List-Unsubscribe-Post with DKIM coverage. Separate receipts from promotions. Never send a live unsubscribe request. [Source](https://www.rfc-editor.org/rfc/rfc8058)

Example — Newsletter → sign in to leave → Newsletter → visible unsubscribe + one click

### CHK-19 • Image ownership

Match each asset to creator, usage rights, attribution and restrictions. Seek provenance records for generated art. Missing metadata alone does not prove infringement. [Source](https://www.copyright.gov/help/faq/faq-fairuse.html)

Example — Hero photo → unknown origin → Hero photo → license record 104

### GAP-11 • Undisclosed AI chat

Check the first interaction, audience and whether AI use is obvious. Review provider and deployer roles, synthetic media marking, exceptions and applicable dates with counsel. [Source](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50)

Example — Hello, I’m your human agent → Hello, I’m an AI assistant

## security

### GAP-05 • Session cookies

Review redacted session settings on HTTPS. Check scope and expiry. Distinguish cross-site flows needing SameSite=None and Secure from first-party sessions, and readable preferences from credentials. [Source](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)

Example — Session · Secure only → Session · Secure · HttpOnly · SameSite=Lax

### GAP-03 • Script policy

Compare configured and effective CSP. Review nonce or hash coverage, object and base restrictions, framing and Trusted Types compatibility. Account for legacy fallback tokens before flagging. [Source](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)

Example — Policy · report only → Tested policy · enforced

### GAP-04 • Private page caching

Inspect supplied response metadata on sensitive routes. Check transport, sniffing, referrer and framing protections by context. Avoid blanket subdomain policies without confirming HTTPS coverage. [Source](https://owasp.org/www-project-secure-headers/)

Example — Account response · public cache → Account response · no-store

### GAP-06 • Sensitive build data

Review build boundaries and existing redacted dependency advisories. Distinguish public identifiers from private credentials. Escalate suspected exposure privately and never test credentials. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)

Example — Client bundle · private token [redacted] → Server secret store · client gets public ID

### GAP-07 • Release artifacts

Inspect the local release manifest, third-party asset integrity and security contact expiry. Public maps may be intentional. Treat missing security.txt as a recommendation unless required. [Source](https://www.rfc-editor.org/rfc/rfc9116)

Example — Public build · internal source archive → Build · private debug archive

### GAP-08 • Verbose errors

Review supplied failure examples, production debug flags and log redaction. Confirm users see safe recovery steps. Avoid triggering errors on live services. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html)

Example — Error page · customer data and trace → Error page · incident reference

### GAP-12 • Sender identity

Review supplied SPF, DKIM and DMARC results and From alignment against provider and volume rules. A DNS entry alone cannot prove delivery or alignment. [Source](https://support.google.com/a/answer/81126)

Example — Bulk mail · authentication unknown → Bulk mail · aligned authentication verified

## performance

### GAP-09 • Slow first impression

Compare field data by device at the 75th percentile. Good targets are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. Inspect image dimensions and long tasks. A lab trace cannot establish field results. [Source](https://web.dev/articles/vitals)

Example — Mobile p75 · LCP 4.2 s → Mobile p75 · LCP 2.1 s

## seo

### GAP-10 • Invisible homepage

Compare production robots directives and headers with staging. Check status, canonical URL, sitemap, robots rules, titles and structured data. Exclude deliberately private pages. Eligibility never guarantees indexing. [Source](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

Example — Production · noindex → Production · indexable

