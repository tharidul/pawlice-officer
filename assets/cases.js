const cases = [
  {
    "id": "CHK-14",
    "topic": "accessibility",
    "title": "Faint checkout text",
    "bad": "Delivery address · #aaa on white",
    "good": "Delivery address · #555 on white",
    "guide": "Measure the rendered 16px label. Contrast rises from 2.32 to 7.46. Check 4.5 for normal text and 3 for large text, in each theme. Exclude incidental decoration.",
    "source": "https://www.w3.org/TR/WCAG22/"
  },
  {
    "id": "CHK-05",
    "topic": "privacy",
    "title": "Cookie consent",
    "bad": "On arrival → ads enabled",
    "good": "Until opt-in → ads disabled",
    "guide": "In an opt-in setup compare fresh, reject, accept and revoke states. Inspect storage and network activity. For Google tags review defaults and updates for analytics_storage, ad_storage, ad_user_data and ad_personalization. Distinguish cookieless signals from stored identifiers.",
    "source": "https://developers.google.com/tag-platform/security/guides/consent"
  },
  {
    "id": "CHK-10",
    "topic": "legal",
    "title": "Hidden checkout fees",
    "bad": "Basket $24 → Pay $31",
    "good": "Basket $24 + handling $7 → Pay $31",
    "guide": "Compare the advertised price with the final charge. Identify mandatory add-ons and explain variable shipping, taxes and renewals before commitment.",
    "source": "https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng"
  },
  {
    "id": "GAP-05",
    "topic": "security",
    "title": "Session cookies",
    "bad": "Session · Secure only",
    "good": "Session · Secure · HttpOnly · SameSite=Lax",
    "guide": "Review redacted session settings on HTTPS. Check scope and expiry. Distinguish cross-site flows needing SameSite=None and Secure from first-party sessions, and readable preferences from credentials.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie"
  },
  {
    "id": "GAP-09",
    "topic": "performance",
    "title": "Slow first impression",
    "bad": "Mobile p75 · LCP 4.2 s",
    "good": "Mobile p75 · LCP 2.1 s",
    "guide": "Compare field data by device at the 75th percentile. Good targets are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. Inspect image dimensions and long tasks. A lab trace cannot establish field results.",
    "source": "https://web.dev/articles/vitals"
  },
  {
    "id": "GAP-10",
    "topic": "seo",
    "title": "Invisible homepage",
    "bad": "Production · noindex",
    "good": "Production · indexable",
    "guide": "Compare production robots directives and headers with staging. Check status, canonical URL, sitemap, robots rules, titles and structured data. Exclude deliberately private pages. Eligibility never guarantees indexing.",
    "source": "https://developers.google.com/search/docs/crawling-indexing/block-indexing"
  },
  {
    "id": "CHK-01",
    "topic": "privacy",
    "title": "Missing privacy notice",
    "bad": "Footer → Privacy → 404",
    "good": "Footer → Privacy → Public notice",
    "guide": "Follow the logged-out link and match collection, recipients, purposes, retention and contact information to actual flows. Ask the owner to resolve unconfirmed data use.",
    "source": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng"
  },
  {
    "id": "CHK-04",
    "topic": "privacy",
    "title": "Unlisted storage",
    "bad": "Notice · session only",
    "good": "Notice · session + analytics ID, 30 days",
    "guide": "Compare actual cookie and local storage lifetimes, purposes and vendors with the notice. Include a combined policy if it covers storage.",
    "source": "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-comply-with-the-pecr-rules/"
  },
  {
    "id": "CHK-06",
    "topic": "privacy",
    "title": "Preselected marketing",
    "bad": "☑ Send offers with my receipt",
    "good": "☐ Send me optional offers",
    "guide": "Where relying on consent, inspect the initial checkbox and stored choice. Separate marketing from messages needed to fulfill the order.",
    "source": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng"
  },
  {
    "id": "CHK-07",
    "topic": "privacy",
    "title": "Unnecessary data",
    "bad": "Newsletter · email + required birth date",
    "good": "Newsletter · email only",
    "guide": "Trace required fields from form to database. Ask why each is necessary. A justified age check may change the outcome.",
    "source": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng"
  },
  {
    "id": "CHK-08",
    "topic": "privacy",
    "title": "Payment page scripts",
    "bad": "Checkout · unknown tracking widget",
    "good": "Checkout · reviewed payment scripts only",
    "guide": "Compare the checkout script list with approvals, integrity controls and change monitoring. Establish payment integration and PCI scope with the provider before drawing conclusions.",
    "source": "https://www.pcisecuritystandards.org/document_library/"
  },
  {
    "id": "CHK-17",
    "topic": "privacy",
    "title": "Children’s accounts",
    "bad": "Kids club · public sharing by default",
    "good": "Kids club · sharing off pending review",
    "guide": "Determine intended ages, jurisdiction and actual knowledge. Review parental notice, verified permissions, exceptions and retention with a specialist. Do not collect real child data.",
    "source": "https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions"
  },
  {
    "id": "CHK-20",
    "topic": "privacy",
    "title": "Vanishing delete button",
    "bad": "Delete account → hides profile only",
    "good": "Deletion request → tracked review",
    "guide": "Trace the request through processors and backups without deleting anything. Distinguish documented retention duties from an abandoned queue.",
    "source": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng"
  },
  {
    "id": "GAP-01",
    "topic": "privacy",
    "title": "Ignored opt-out",
    "bad": "Opt-out received → sale still enabled",
    "good": "Opt-out received → sale suppressed",
    "guide": "For covered California flows, trace the GPC signal through server and client to sale and sharing controls. Confirm applicability before marking a failure.",
    "source": "https://oag.ca.gov/privacy/ccpa"
  },
  {
    "id": "CHK-02",
    "topic": "legal",
    "title": "Placeholder terms",
    "bad": "Start trial → [COMPANY] terms",
    "good": "Start trial → current service terms",
    "guide": "Follow links before signup. Compare renewal, cancellation and trader identity to the actual offer. Review whether terms apply to this service.",
    "source": "https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng"
  },
  {
    "id": "CHK-03",
    "topic": "legal",
    "title": "Withdrawal dead end",
    "bad": "Eligible order → contact us later",
    "good": "Eligible order → withdraw → confirm → receipt",
    "guide": "Check jurisdiction, product, exclusions, deadline and national implementation. For applicable EU online contracts review withdrawal access and durable confirmation. Distinguish statutory withdrawal from voluntary returns.",
    "source": "https://eur-lex.europa.eu/eli/dir/2023/2673/oj/eng"
  },
  {
    "id": "CHK-09",
    "topic": "legal",
    "title": "Phantom countdown",
    "bad": "Only 10 seconds left → resets on reload",
    "good": "Offer ends Friday at 18:00 UTC",
    "guide": "Compare repeat visits with the campaign schedule. Look for pressure tactics, bundled extras and cancellation obstacles. Verify the underlying offer before flagging.",
    "source": "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf"
  },
  {
    "id": "CHK-11",
    "topic": "legal",
    "title": "Invented reviews",
    "bad": "Five stars · seeded sample in production",
    "good": "Verified purchase · disclosed incentive",
    "guide": "Trace testimonials to records and material connections. Exclude clearly marked demos. Static text alone does not prove fabrication.",
    "source": "https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers"
  },
  {
    "id": "CHK-12",
    "topic": "legal",
    "title": "Unproven promises",
    "bad": "Guaranteed to double revenue",
    "good": "Track monthly revenue",
    "guide": "Request substantiation for measurable claims and compare the evidence to the audience and timeframe. Distinguish opinion from objective promises.",
    "source": "https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business"
  },
  {
    "id": "CHK-16",
    "topic": "legal",
    "title": "Unknown seller",
    "bad": "Contact → anonymous form",
    "good": "Contact → trader identity and address",
    "guide": "For covered providers including German DDG section 5 cases, check identity, address, direct contact and applicable registration details. Confirm local obligations with counsel.",
    "source": "https://www.gesetze-im-internet.de/ddg/__5.html"
  },
  {
    "id": "CHK-18",
    "topic": "legal",
    "title": "Newsletter trap",
    "bad": "Newsletter → sign in to leave",
    "good": "Newsletter → visible unsubscribe + one click",
    "guide": "Determine sender volume and recipient rules. For one-click mail check List-Unsubscribe HTTPS and List-Unsubscribe-Post with DKIM coverage. Separate receipts from promotions. Never send a live unsubscribe request.",
    "source": "https://www.rfc-editor.org/rfc/rfc8058"
  },
  {
    "id": "CHK-19",
    "topic": "legal",
    "title": "Image ownership",
    "bad": "Hero photo → unknown origin",
    "good": "Hero photo → license record 104",
    "guide": "Match each asset to creator, usage rights, attribution and restrictions. Seek provenance records for generated art. Missing metadata alone does not prove infringement.",
    "source": "https://www.copyright.gov/help/faq/faq-fairuse.html"
  },
  {
    "id": "CHK-13",
    "topic": "accessibility",
    "title": "Nameless controls",
    "bad": "Cart button · no accessible name",
    "good": "Cart button · Open basket",
    "guide": "Inspect the accessibility tree and meaningful image alternatives. Decorative artwork can use empty alt. Avoid repeating adjacent text.",
    "source": "https://www.w3.org/TR/WCAG22/"
  },
  {
    "id": "CHK-15",
    "topic": "accessibility",
    "title": "Keyboard dead end",
    "bad": "Tab → dialog → background",
    "good": "Tab → dialog → Close → launcher",
    "guide": "Walk the page by keyboard, including Escape, focus return, visible focus, target size and drag alternatives. Test zoom, forms and assistive technology manually before sign-off.",
    "source": "https://www.w3.org/TR/WCAG22/"
  },
  {
    "id": "GAP-02",
    "topic": "accessibility",
    "title": "Accessibility information",
    "bad": "Help → overlay only",
    "good": "Help → accessible service guide",
    "guide": "Determine whether the service is covered by applicable accessibility law and exemptions. Review accessibility information and feedback paths. A widget cannot establish conformance.",
    "source": "https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng"
  },
  {
    "id": "GAP-03",
    "topic": "security",
    "title": "Script policy",
    "bad": "Policy · report only",
    "good": "Tested policy · enforced",
    "guide": "Compare configured and effective CSP. Review nonce or hash coverage, object and base restrictions, framing and Trusted Types compatibility. Account for legacy fallback tokens before flagging.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP"
  },
  {
    "id": "GAP-04",
    "topic": "security",
    "title": "Private page caching",
    "bad": "Account response · public cache",
    "good": "Account response · no-store",
    "guide": "Inspect supplied response metadata on sensitive routes. Check transport, sniffing, referrer and framing protections by context. Avoid blanket subdomain policies without confirming HTTPS coverage.",
    "source": "https://owasp.org/www-project-secure-headers/"
  },
  {
    "id": "GAP-06",
    "topic": "security",
    "title": "Sensitive build data",
    "bad": "Client bundle · private token [redacted]",
    "good": "Server secret store · client gets public ID",
    "guide": "Review build boundaries and existing redacted dependency advisories. Distinguish public identifiers from private credentials. Escalate suspected exposure privately and never test credentials.",
    "source": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
  },
  {
    "id": "GAP-07",
    "topic": "security",
    "title": "Release artifacts",
    "bad": "Public build · internal source archive",
    "good": "Build · private debug archive",
    "guide": "Inspect the local release manifest, third-party asset integrity and security contact expiry. Public maps may be intentional. Treat missing security.txt as a recommendation unless required.",
    "source": "https://www.rfc-editor.org/rfc/rfc9116"
  },
  {
    "id": "GAP-08",
    "topic": "security",
    "title": "Verbose errors",
    "bad": "Error page · customer data and trace",
    "good": "Error page · incident reference",
    "guide": "Review supplied failure examples, production debug flags and log redaction. Confirm users see safe recovery steps. Avoid triggering errors on live services.",
    "source": "https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html"
  },
  {
    "id": "GAP-11",
    "topic": "legal",
    "title": "Undisclosed AI chat",
    "bad": "Hello, I’m your human agent",
    "good": "Hello, I’m an AI assistant",
    "guide": "Check the first interaction, audience and whether AI use is obvious. Review provider and deployer roles, synthetic media marking, exceptions and applicable dates with counsel.",
    "source": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50"
  },
  {
    "id": "GAP-12",
    "topic": "security",
    "title": "Sender identity",
    "bad": "Bulk mail · authentication unknown",
    "good": "Bulk mail · aligned authentication verified",
    "guide": "Review supplied SPF, DKIM and DMARC results and From alignment against provider and volume rules. A DNS entry alone cannot prove delivery or alignment.",
    "source": "https://support.google.com/a/answer/81126"
  }
];
