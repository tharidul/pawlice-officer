const cases = [
  {
    "id": "CHK-14",
    "topic": "accessibility",
    "title": "Text is hard to read",
    "bad": "The address label is light gray on white.",
    "good": "Darker text makes the label easier to read.",
    "guide": "Measure the rendered 16px label. Contrast rises from 2.32 to 7.46. Check 4.5 for normal text and 3 for large text, in each theme. Exclude incidental decoration.",
    "source": "https://www.w3.org/TR/WCAG22/",
    "summary": "Check that the text stands out from the background in both light and dark mode."
  },
  {
    "id": "CHK-05",
    "topic": "privacy",
    "title": "Ads start before people agree",
    "bad": "Ad cookies turn on as soon as the page opens.",
    "good": "Ad cookies stay off until the visitor agrees.",
    "guide": "In an opt-in setup compare fresh, reject, accept and revoke states. Inspect storage and network activity. For Google tags review defaults and updates for analytics_storage, ad_storage, ad_user_data and ad_personalization. Distinguish cookieless signals from stored identifiers.",
    "source": "https://developers.google.com/tag-platform/security/guides/consent",
    "summary": "If your site asks for permission, check what happens when someone says no or changes their mind."
  },
  {
    "id": "CHK-10",
    "topic": "legal",
    "title": "A fee appears at the last step",
    "bad": "The cart shows $24. The payment page asks for $31.",
    "good": "The cart shows $24 for the item and $7 for handling. The total is $31.",
    "guide": "Compare the advertised price with the final charge. Identify mandatory add-ons and explain variable shipping, taxes and renewals before commitment.",
    "source": "https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng",
    "summary": "Follow the price from the product page to checkout. Can shoppers see every required fee before they pay?"
  },
  {
    "id": "GAP-05",
    "topic": "security",
    "title": "Sign-in cookies have too little protection",
    "bad": "Scripts on the page can read the sign-in cookie.",
    "good": "The browser keeps the sign-in cookie out of reach of page scripts.",
    "guide": "Review redacted session settings on HTTPS. Check scope and expiry. Distinguish cross-site flows needing SameSite=None and Secure from first-party sessions, and readable preferences from credentials.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie",
    "summary": "A cookie can keep someone signed in. Ask your developer which pages can use it and when it expires."
  },
  {
    "id": "GAP-09",
    "topic": "performance",
    "title": "The main content loads slowly",
    "bad": "The main image takes 4.2 seconds to appear on a phone.",
    "good": "The same image appears in 2.1 seconds.",
    "guide": "Compare field data by device at the 75th percentile. Good targets are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. Inspect image dimensions and long tasks. A lab trace cannot establish field results.",
    "source": "https://web.dev/articles/vitals",
    "summary": "Check how long real visitors wait to see the main part of the page. Look at phones and computers separately."
  },
  {
    "id": "GAP-10",
    "topic": "seo",
    "title": "Search engines skip the home page",
    "bad": "The live site tells search engines to leave it out of results.",
    "good": "The live site allows search engines to list the home page.",
    "guide": "Compare production robots directives and headers with staging. Check status, canonical URL, sitemap, robots rules, titles and structured data. Exclude deliberately private pages. Eligibility never guarantees indexing.",
    "source": "https://developers.google.com/search/docs/crawling-indexing/block-indexing",
    "summary": "Check whether settings from your test site carried over when you went live. A search engine still decides which pages to list."
  },
  {
    "id": "CHK-01",
    "topic": "privacy",
    "title": "The privacy link is broken",
    "bad": "The Privacy link opens an error page.",
    "good": "Anyone can read the privacy notice without signing in.",
    "guide": "Follow the logged-out link and match collection, recipients, purposes, retention and contact information to actual flows. Ask the owner to resolve unconfirmed data use.",
    "source": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng",
    "summary": "Open the link while signed out. Does it explain what you collect, why, who gets it, how long you keep it and how to contact you?"
  },
  {
    "id": "CHK-04",
    "topic": "privacy",
    "title": "The privacy notice leaves out a cookie",
    "bad": "The notice says all cookies disappear when you close the browser.",
    "good": "The notice also lists a cookie that tracks visits for 30 days.",
    "guide": "Compare actual cookie and local storage lifetimes, purposes and vendors with the notice. Include a combined policy if it covers storage.",
    "source": "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-comply-with-the-pecr-rules/",
    "summary": "Compare what the site saves on a visitor’s device with what the notice says. Check who uses each item and for how long."
  },
  {
    "id": "CHK-06",
    "topic": "privacy",
    "title": "The site signs shoppers up for offers",
    "bad": "The box for email offers is already checked.",
    "good": "Shoppers can tick a separate box to get offers.",
    "guide": "Where relying on consent, inspect the initial checkbox and stored choice. Separate marketing from messages needed to fulfill the order.",
    "source": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng",
    "summary": "If you ask for permission to send offers, check that shoppers can get their receipt without signing up."
  },
  {
    "id": "CHK-07",
    "topic": "privacy",
    "title": "A form asks for extra details",
    "bad": "You need a birth date to join the mailing list.",
    "good": "You only need an email address.",
    "guide": "Trace required fields from form to database. Ask why each is necessary. A justified age check may change the outcome.",
    "source": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng",
    "summary": "Ask why each field is required. Some services need to check age. Others can leave that question out."
  },
  {
    "id": "CHK-08",
    "topic": "privacy",
    "title": "Unknown code runs at checkout",
    "bad": "A tracking tool runs on the payment page. No one knows who added it.",
    "good": "The team has checked and approved each tool on the page.",
    "guide": "Compare the checkout script list with approvals, integrity controls and change monitoring. Establish payment integration and PCI scope with the provider before drawing conclusions.",
    "source": "https://www.pcisecuritystandards.org/document_library/",
    "summary": "List the tools that run at checkout. Ask your payment provider which safety checks apply."
  },
  {
    "id": "CHK-17",
    "topic": "privacy",
    "title": "Children’s posts start out public",
    "bad": "Anyone can see a child’s first post.",
    "good": "Sharing stays off while the team checks who can give permission.",
    "guide": "Determine intended ages, jurisdiction and actual knowledge. Review parental notice, verified permissions, exceptions and retention with a specialist. Do not collect real child data.",
    "source": "https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions",
    "summary": "Use made-up accounts. Ask a specialist which rules apply to the children who use your site and where they live."
  },
  {
    "id": "CHK-20",
    "topic": "privacy",
    "title": "Delete only hides the profile",
    "bad": "The profile disappears, but no one gets a request to delete the data.",
    "good": "The team can follow each request until it has a clear outcome.",
    "guide": "Trace the request through processors and backups without deleting anything. Distinguish documented retention duties from an abandoned queue.",
    "source": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng",
    "summary": "Use a sample request to check what happens to copies and backups. Ask what the team must keep and why. Leave real accounts alone."
  },
  {
    "id": "GAP-01",
    "topic": "privacy",
    "title": "The site ignores a privacy choice",
    "bad": "Someone asks the site to stop selling their data. The site keeps selling it.",
    "good": "The site passes the choice on to the systems that sell or share data.",
    "guide": "For covered California flows, trace the GPC signal through server and client to sale and sharing controls. Confirm applicability before marking a failure.",
    "source": "https://oag.ca.gov/privacy/ccpa",
    "summary": "Some browsers can send a privacy request for the visitor. Check whether the rule applies to your site and whether each system follows the choice."
  },
  {
    "id": "CHK-02",
    "topic": "legal",
    "title": "The terms still show sample text",
    "bad": "The trial agreement names the seller as [COMPANY].",
    "good": "The agreement names the seller and explains the current trial.",
    "guide": "Follow links before signup. Compare renewal, cancellation and trader identity to the actual offer. Review whether terms apply to this service.",
    "source": "https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng",
    "summary": "Read the terms before signing up. Do the renewal price and cancellation steps match the offer?"
  },
  {
    "id": "CHK-03",
    "topic": "legal",
    "title": "Shoppers cannot cancel an eligible order",
    "bad": "The site tells the shopper to contact someone later.",
    "good": "The shopper can cancel online and gets a receipt to keep.",
    "guide": "Check jurisdiction, product, exclusions, deadline and national implementation. For applicable EU online contracts review withdrawal access and durable confirmation. Distinguish statutory withdrawal from voluntary returns.",
    "source": "https://eur-lex.europa.eu/eli/dir/2023/2673/oj/eng",
    "summary": "Check which orders people have a legal right to cancel and how long they have. Store return policies can have different rules."
  },
  {
    "id": "CHK-09",
    "topic": "legal",
    "title": "The sale timer keeps restarting",
    "bad": "The timer goes back to 10 seconds whenever you refresh.",
    "good": "The page shows the real end time, Friday at 18:00 UTC.",
    "guide": "Compare repeat visits with the campaign schedule. Look for pressure tactics, bundled extras and cancellation obstacles. Verify the underlying offer before flagging.",
    "source": "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf",
    "summary": "Open the offer again and compare the deadline with the sale schedule."
  },
  {
    "id": "CHK-11",
    "topic": "legal",
    "title": "Sample reviews look real",
    "bad": "A made-up five-star review appears on the live store.",
    "good": "The store shows a real buyer’s review and says they got a discount for writing it.",
    "guide": "Trace testimonials to records and material connections. Exclude clearly marked demos. Static text alone does not prove fabrication.",
    "source": "https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers",
    "summary": "Check where each review came from and whether the reviewer got anything in return. Wording alone cannot tell you if a review is real."
  },
  {
    "id": "CHK-12",
    "topic": "legal",
    "title": "A promise has no proof",
    "bad": "“We guarantee you’ll double your sales.”",
    "good": "“See your sales each month.”",
    "guide": "Request substantiation for measurable claims and compare the evidence to the audience and timeframe. Distinguish opinion from objective promises.",
    "source": "https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business",
    "summary": "Ask what supports each promise. Do the results cover the same customers and time period as the claim?"
  },
  {
    "id": "CHK-16",
    "topic": "legal",
    "title": "Shoppers cannot tell who sells the product",
    "bad": "The contact page only has a form.",
    "good": "The page gives the seller’s name, address and contact details.",
    "guide": "For covered providers including German DDG section 5 cases, check identity, address, direct contact and applicable registration details. Confirm local obligations with counsel.",
    "source": "https://www.gesetze-im-internet.de/ddg/__5.html",
    "summary": "Try to find the seller and a way to reach them. Ask a legal adviser which business details you need to show."
  },
  {
    "id": "CHK-18",
    "topic": "legal",
    "title": "Leaving a mailing list is hard",
    "bad": "Readers must sign in to stop getting offers.",
    "good": "Readers can unsubscribe from the email in one click.",
    "guide": "Determine sender volume and recipient rules. For one-click mail check List-Unsubscribe HTTPS and List-Unsubscribe-Post with DKIM coverage. Separate receipts from promotions. Never send a live unsubscribe request.",
    "source": "https://www.rfc-editor.org/rfc/rfc8058",
    "summary": "Look for a clear way to stop offers in a sample email. Check receipts separately. Leave real subscriptions unchanged."
  },
  {
    "id": "CHK-19",
    "topic": "legal",
    "title": "The team cannot trace a photo",
    "bad": "No one knows where the main photo came from.",
    "good": "The team has a record showing where it can use the photo.",
    "guide": "Match each asset to creator, usage rights, attribution and restrictions. Seek provenance records for generated art. Missing metadata alone does not prove infringement.",
    "source": "https://www.copyright.gov/help/faq/faq-fairuse.html",
    "summary": "Find the creator, the terms of use and any credit you need to give. Missing details alone do not prove misuse."
  },
  {
    "id": "CHK-13",
    "topic": "accessibility",
    "title": "A button has no name",
    "bad": "A screen reader says “button”.",
    "good": "A screen reader says “Open cart, button”.",
    "guide": "Inspect the accessibility tree and meaningful image alternatives. Decorative artwork can use empty alt. Avoid repeating adjacent text.",
    "source": "https://www.w3.org/TR/WCAG22/",
    "summary": "Listen to each button with a screen reader. Can you tell what it does without seeing the icon?"
  },
  {
    "id": "CHK-15",
    "topic": "accessibility",
    "title": "The keyboard loses its place",
    "bad": "Pressing Tab moves behind an open pop-up.",
    "good": "Tab stays in the pop-up. Closing it takes you back to the button that opened it.",
    "guide": "Walk the page by keyboard, including Escape, focus return, visible focus, target size and drag alternatives. Test zoom, forms and assistive technology manually before sign-off.",
    "source": "https://www.w3.org/TR/WCAG22/",
    "summary": "Put the mouse aside. Can you see where you are, reach each control and close the pop-up with Escape?"
  },
  {
    "id": "GAP-02",
    "topic": "accessibility",
    "title": "Visitors cannot find accessibility help",
    "bad": "The help page only offers a tool to change the text size.",
    "good": "The page explains how to use the service and report a problem.",
    "guide": "Determine whether the service is covered by applicable accessibility law and exemptions. Review accessibility information and feedback paths. A widget cannot establish conformance.",
    "source": "https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng",
    "summary": "Look for instructions people can use with a keyboard or screen reader. Ask which accessibility rules apply to your service."
  },
  {
    "id": "GAP-03",
    "topic": "security",
    "title": "The site warns about code but lets it run",
    "bad": "The browser reports code that breaks the site’s rules but still runs it.",
    "good": "After testing, the team tells browsers to block code that breaks the rules.",
    "guide": "Compare configured and effective CSP. Review nonce or hash coverage, object and base restrictions, framing and Trusted Types compatibility. Account for legacy fallback tokens before flagging.",
    "source": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP",
    "summary": "Ask your developer which rules the browser enforces. A report can help with testing before you turn on blocking."
  },
  {
    "id": "GAP-04",
    "topic": "security",
    "title": "A shared system can save private pages",
    "bad": "A shared server can save a copy of an account page.",
    "good": "The page tells browsers and shared servers to skip saving a copy.",
    "guide": "Inspect supplied response metadata on sensitive routes. Check transport, sniffing, referrer and framing protections by context. Avoid blanket subdomain policies without confirming HTTPS coverage.",
    "source": "https://owasp.org/www-project-secure-headers/",
    "summary": "Ask your developer how the site handles pages with personal information. Check a sample with private details removed."
  },
  {
    "id": "GAP-06",
    "topic": "security",
    "title": "A private key appears in public code",
    "bad": "The site sends a secret key to every visitor’s browser.",
    "good": "The server keeps the key private. The browser gets only a public ID.",
    "guide": "Review build boundaries and existing redacted dependency advisories. Distinguish public identifiers from private credentials. Escalate suspected exposure privately and never test credentials.",
    "source": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
    "summary": "Ask which values visitors can see. If you spot a possible secret, tell the owner privately. Never copy it into a report or try it."
  },
  {
    "id": "GAP-07",
    "topic": "security",
    "title": "Internal files go live by mistake",
    "bad": "The public site includes a download of the team’s private code.",
    "good": "The team keeps that download in a private folder.",
    "guide": "Inspect the local release manifest, third-party asset integrity and security contact expiry. Public maps may be intentional. Treat missing security.txt as a recommendation unless required.",
    "source": "https://www.rfc-editor.org/rfc/rfc9116",
    "summary": "Review the list of files before you publish. Check that each file is meant for visitors."
  },
  {
    "id": "GAP-08",
    "topic": "security",
    "title": "Error messages show private details",
    "bad": "An error page shows a customer’s details and lines of code.",
    "good": "The page says “Please try again. If you need help, give support code 482.”",
    "guide": "Review supplied failure examples, production debug flags and log redaction. Confirm users see safe recovery steps. Avoid triggering errors on live services.",
    "source": "https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html",
    "summary": "Read a sample error message. Does it give the next step and keep private information out of view? Avoid causing errors on the live site."
  },
  {
    "id": "GAP-11",
    "topic": "legal",
    "title": "An AI chat claims to be human",
    "bad": "“Hi, I’m a real person.”",
    "good": "“Hi, I’m an AI assistant.”",
    "guide": "Check the first interaction, audience and whether AI use is obvious. Review provider and deployer roles, synthetic media marking, exceptions and applicable dates with counsel.",
    "source": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
    "summary": "Read the first message. Can visitors tell who or what they’re talking to? Ask a legal adviser which notices apply."
  },
  {
    "id": "GAP-12",
    "topic": "security",
    "title": "Email recipients cannot verify the sender",
    "bad": "The team has no record of sender checks for its newsletter.",
    "good": "A sample email passes the checks for the sender’s domain.",
    "guide": "Review supplied SPF, DKIM and DMARC results and From alignment against provider and volume rules. A DNS entry alone cannot prove delivery or alignment.",
    "source": "https://support.google.com/a/answer/81126",
    "summary": "Ask your email provider to show the results for a sample message. Check that the sender address matches the domain the provider verified."
  }
];
