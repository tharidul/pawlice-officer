# Launch checks

For each ID, confirm that the scope applies. An absent feature with evidence is N/A. An unknown fact needs MANUAL-REVIEW. Read the linked guidance and confirm current local rules before making any legal judgment. Examples use made-up data.

Record where the evidence came from and what you observed. The fields below describe the expected observations for one sample. A slash between values means either value is accepted. Record counts as whole numbers. Check every listed condition. After a fix repeat the same steps with the same sample and compare the results. Never treat a single sample as proof for all pages.

## privacy

### CHK-05 • Ad cookies start before permission

Scope — UK sites that need permission for ad cookies

If you need permission for ad cookies, check what happens before people agree, when they say no and when they change their mind. Compare clean browser records before a choice, after refusal and after withdrawal. Count ad cookies set without permission. A request alone does not prove a cookie was stored.

Example — Ad cookies turn on as soon as the page opens. → Ad cookies stay off until the visitor agrees.

Expected observations — `unauthorized_ad_cookies=0`. A mismatch gives WARN. [Source](https://cy.ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-comply-with-the-pecr-rules/)

### CHK-01 • The privacy link is broken

Scope — Sites collecting personal data under GDPR

Open the link while signed out. Does it explain what you collect, why, who gets it, how long you keep it and how to contact you? Open the privacy notice while signed out. Compare its purposes, recipients, contact details and retention periods with the data inventory. See Articles 12 to 14.

Example — The Privacy link opens an error page. → Anyone can read the privacy notice without signing in.

Expected observations — `notice_visible=true undisclosed_uses=0 contact_listed=true`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

### CHK-04 • The privacy notice leaves out a cookie

Scope — UK sites using cookies or similar storage

Compare what the site saves on a visitor’s device with what the notice says. Check who uses each item and for how long. Compare browser storage with the notice. Record each purpose, provider and lifetime. Check local rules and exceptions for essential storage.

Example — The notice says all cookies disappear when you close the browser. → The notice also lists a cookie that tracks visits for 30 days.

Expected observations — `unlisted_items=0 unexplained_purposes=0 lifetime_mismatches=0`. A mismatch gives WARN. [Source](https://cy.ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-comply-with-the-pecr-rules/)

### CHK-06 • The site signs shoppers up for offers

Scope — Marketing based on consent under GDPR

If you ask for permission to send offers, check that shoppers can get their receipt without signing up. Review a fresh signup and a sample record. Check that offers start off and that a purchase can finish without joining a mailing list. See Article 7.

Example — The box for email offers is already checked. → Shoppers can tick a separate box to get offers.

Expected observations — `prechecked=false marketing_required=false`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

### CHK-07 • A form asks for extra details

Scope — Forms collecting personal data under GDPR

Ask why each field is required. Some services need to check age. Others can leave that question out. Match every required field to a documented purpose under Article 5. Ask the owner why a less detailed answer would not work. Account for required age checks.

Example — You need a birth date to join the mailing list. → You only need an email address.

Expected observations — `unnecessary_required_fields=0`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

### CHK-08 • Unknown code runs at checkout

Scope — Payment pages covered by PCI DSS 6.4.3

List the tools that run at checkout. Ask your payment provider which safety checks apply. Ask the payment provider to confirm scope. Compare the approved list with scripts that run on the payment page. Check approval, business need and protection against changes for each one.

Example — A tracking tool runs on the payment page. No one knows who added it. → The team has checked and approved each tool on the page.

Expected observations — `unapproved_scripts=0 unjustified_scripts=0 unverified_scripts=0`. A mismatch gives WARN. [Source](https://www.pcisecuritystandards.org/wp-content/uploads/2025/09/NACM_WEDNESDAY_Track-2_12_6.4.3-and-11.6.1_Now-What_Jeff-Zitomer_-Jeff-Man_FINAL_APPROVED_9.9.pdf#page=6)

### CHK-17 • Children’s posts start out public

Scope — Children’s services covered by US COPPA

Use made-up accounts. Ask a specialist which rules apply to the children who use your site and where they live. Review a fictional child account. Check whether public sharing exposes personal details before required parent permission. Ask a specialist to confirm age, scope and exceptions.

Example — Anyone can see a child’s first post. → Sharing stays off while the team checks who can give permission.

Expected observations — `public_before_permission=false parent_notice_present=true`. A mismatch gives WARN. [Source](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)

### CHK-20 • Delete only hides the profile

Scope — Services handling GDPR erasure requests

Use a sample request to check what happens to copies and backups. Ask what the team must keep and why. Leave real accounts alone. Trace a sample request through the system and its providers. Check what was removed, what remains and why. A hidden profile alone cannot prove deletion. See Article 17.

Example — The profile disappears, but no one gets a request to delete the data. → The team can follow each request until it has a clear outcome.

Expected observations — `request_tracked=true unexplained_retained_copies=0`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

### GAP-01 • The site ignores a privacy choice

Scope — California businesses subject to the relevant opt-out rules

Some browsers can send a privacy request for the visitor. Check whether the rule applies to your site and whether each system follows the choice. Compare an existing Global Privacy Control test with the sale and sharing settings downstream. Respect documented exceptions.

Example — Someone asks the site to stop selling their data. The site keeps selling it. → The site passes the choice on to the systems that sell or share data.

Expected observations — `sales_after_opt_out=0 sharing_after_opt_out=0`. A mismatch gives WARN. [Source](https://oag.ca.gov/privacy/ccpa)

### PRV-01 • Changing a privacy choice is hard

Scope — Processing based on GDPR consent

Can people take back permission as easily as they gave it? Compare the steps and effort for both paths. Check the saved choice after withdrawal. See Article 7(3).

Example — People can agree in one click but must call to withdraw. → People can change the same choice in settings.

Expected observations — `withdrawal_as_easy=true choice_updated=true`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

### PRV-02 • Old records stay forever

Scope — Personal data kept under GDPR

Ask what happens to a record when the agreed time to keep it ends. Compare the retention schedule with dated sample records and cleanup logs. Exclude valid holds. See Article 5(1)(e).

Example — Expired trial profiles remain in a database with no reason. → A scheduled job clears expired trial profiles.

Expected observations — `overdue_records_without_hold=0`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

### PRV-03 • A data request misses records

Scope — GDPR access requests

Does the reply cover every place that holds this person’s data? Compare a sample reply with the inventory. Check third-party rights and lawful exclusions before counting omissions. See Article 15.

Example — A customer receives a profile but their support messages are missing. → The reply includes all personal data the customer may receive.

Expected observations — `missing_eligible_records=0`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

### PRV-04 • A corrected address changes back

Scope — GDPR correction requests

Check whether a correction lasts when systems share information. Compare an approved correction with the next sync and affected copies using sample data. See Articles 16 and 19.

Example — An old record overwrites a new address overnight. → The address stays correct after the next update.

Expected observations — `stale_copies_after_sync=0`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

### PRV-05 • A data export is hard to reuse

Scope — Eligible GDPR portability requests

Check that another tool can open the export and read each field. Confirm automated processing and the legal basis. Open a sample in a second tool. Compare eligible fields with the original. See Article 20.

Example — People receive a screenshot of their records. → They get a file another service can read, such as CSV.

Expected observations — `machine_readable=true missing_export_fields=0`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

### PRV-06 • A privacy hold gets ignored

Scope — Approved GDPR restrictions on processing

Check where a record goes after someone limits its use. Trace a sample through scheduled jobs. Count uses outside storage and permitted exceptions. See Article 18.

Example — A record on hold still feeds a marketing list. → The system skips the record while the hold applies.

Expected observations — `uses_outside_restriction=0`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)

## legal

### CHK-10 • A fee appears at the last step

Scope — Paid orders under EU consumer rules

Follow the price from the product page to checkout. Can shoppers see every required fee before they pay? Compare the offer, cart and payment total in the same currency. Include required fees and explain costs that depend on the address. See Article 6.

Example — The cart shows $24. The payment page asks for $31. → The cart shows $24 for the item and $7 for handling. The total is $31.

Expected observations — `hidden_required_fees=0 variable_costs_explained=true`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng/pdf)

### CHK-02 • The terms still show sample text

Scope — EU consumer subscriptions that start with a trial

Read the terms before signing up. Do the renewal price and cancellation steps match the offer? Open the terms before signup. Compare the named business, renewal price and cancellation steps with the offer. A software license answers a different question. See Article 6.

Example — The trial agreement names the seller as [COMPANY]. → The agreement names the seller and explains the current trial.

Expected observations — `placeholders=0 renewal_matches=true cancellation_matches=true`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng/pdf)

### CHK-03 • Shoppers cannot cancel an eligible order

Scope — Eligible EU online contracts with a right to withdraw

Check which orders people have a legal right to cancel and how long they have. Store return policies can have different rules. Confirm local law, dates, deadline and exceptions first. Trace a sample through the withdrawal option, confirmation step and receipt the customer can keep. See Article 11a.

Example — The site tells the shopper to contact someone later. → The shopper can cancel online and gets a receipt to keep.

Expected observations — `withdrawal_available=true confirmation_step=true durable_receipt=true`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/dir/2023/2673/oj/eng)

### CHK-09 • The sale timer keeps restarting

Scope — Promotions with a real deadline

Open the offer again and compare the deadline with the sale schedule. Compare the same offer across two visits with the campaign schedule. Allow genuine separate sales and individual deadlines. Record any false reset.

Example — The timer goes back to 10 seconds whenever you refresh. → The page shows the real end time, Friday at 18:00 UTC.

Expected observations — `false_timer_resets=0`. A mismatch gives WARN. [Source](https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf)

### CHK-11 • Sample reviews look real

Scope — Published customer reviews subject to US FTC rules

Check where each review came from and whether the reviewer got anything in return. Wording alone cannot tell you if a review is real. Check a sample against purchase or experience records. Separate clearly labeled demos. Missing records need review. A reward cannot depend on a positive rating.

Example — A made-up five-star review appears on the live store. → The store shows a real buyer’s review. A discount was disclosed and did not depend on the rating.

Expected observations — `fabricated_reviews=0 rewards_tied_to_sentiment=0`. A mismatch gives WARN. [Source](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers)

### CHK-12 • A promise has no proof

Scope — Measurable claims in US advertising

Ask what supports each promise. Do the results cover the same customers and time period as the claim? Request evidence held when the claim was made. Compare the audience, result and time period. Exclude obvious opinions. Ask for review if evidence is missing.

Example — “We guarantee you’ll double your sales.” → “See your sales each month.”

Expected observations — `unsupported_claims=0 audience_matches=true period_matches=true`. A mismatch gives WARN. [Source](https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business)

### CHK-16 • Shoppers cannot tell who sells the product

Scope — EU consumer sales by a business

Try to find the seller and a way to reach them before you place an order. Check the offer before payment for the business name, address and a working way to contact the seller. Confirm local requirements with a legal adviser.

Example — The contact page only has a form. → The page gives the seller’s name, address and contact details.

Expected observations — `business_named=true address_shown=true contact_available=true`. A mismatch gives WARN. [Source](https://europa.eu/youreurope/citizens/consumers/shopping/contract-information/index_en.htm)

### CHK-18 • One-click unsubscribe is missing

Scope — Promotional lists that need one-click unsubscribe

Ask your email provider to check a sample message for the one-click option built into email apps. A link in the footer is a separate feature. Read a saved message. Check the HTTPS link in List-Unsubscribe, the List-Unsubscribe-Post value and a valid DKIM signature covering both headers. Never send a live request. See RFC 8058.

Example — Readers must sign in to stop getting offers. → Readers can unsubscribe from the email in one click.

Expected observations — `https_link=true one_click_post=true headers_signed=true`. A mismatch gives WARN. [Source](https://www.rfc-editor.org/rfc/rfc8058)

### CHK-19 • The team cannot trace a photo

Scope — Published photos and illustrations

Find the creator, the terms of use and any credit you need to give. Missing details alone do not prove misuse. Check who created each image and how the site may use it. Check whether the creator needs credit. Ask the owner about missing records. A missing name alone does not prove misuse.

Example — No one knows where the main photo came from. → The team has a record showing where it can use the photo.

Expected observations — `unresolved_rights=0 missing_required_credits=0`. A mismatch gives WARN. [Source](https://www.copyright.gov/help/faq/faq-fairuse.html)

### GAP-11 • An AI chat claims to be human

Scope — AI chat covered by EU AI Act Article 50

Read the first message. Can visitors tell who or what they’re talking to? Ask a legal adviser which notices apply. Review the first message and the surrounding page. Ask counsel about roles, dates and whether AI use is already obvious. Use this check only when disclosure is required.

Example — “Hi, I’m a real person.” → “Hi, I’m an AI assistant.”

Expected observations — `disclosed_at_first_contact=true`. A mismatch gives WARN. [Source](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50)

### LAW-01 • A paid extra starts selected

Scope — EU consumer orders with optional charges

Check that shoppers choose each paid extra themselves. Start with a fresh cart. Compare the price before and after each optional choice. See Article 22 of the Consumer Rights Directive.

Example — Travel insurance is already in the cart. → The shopper can choose to add insurance.

Expected observations — `preselected_paid_extras=0`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng/pdf)

### LAW-02 • The order button hides a charge

Scope — EU online orders with a payment obligation

Can a shopper tell that the next click commits them to pay? Read the final control in each supported language. Ask a local reviewer whether it clearly shows the obligation to pay. See Article 8(2).

Example — The final paid order button says Continue. → The final button says Order and pay.

Expected observations — `payment_clear_on_control=true`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng/pdf)

### LAW-03 • A buyer gets no order record

Scope — Covered EU distance contracts

Check what buyers can keep after an order. Compare a sample confirmation with the order and required information. Check timing and whether buyers can keep an unchanged copy. See Article 8(7).

Example — The only confirmation disappears when the tab closes. → The buyer gets an email with the order and terms.

Expected observations — `durable_copy=true required_details_present=true sent_in_time=true`. A mismatch gives WARN. [Source](https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng/pdf)

### LAW-04 • A paid post hides the sponsor

Scope — US endorsements with a material connection

Can readers see a connection that could affect the recommendation? Review the post as shown on a phone. Check that the disclosure is clear in the same language and visible with the endorsement. Confirm scope with counsel.

Example — A creator recommends a free gift without mentioning it. → The creator says who provided the gift next to the recommendation.

Expected observations — `connection_clear=true disclosure_visible=true`. A mismatch gives WARN. [Source](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers)

### LAW-05 • A sales email hides the sender’s address

Scope — US commercial email covered by CAN-SPAM

Look for a postal address people can use to reach the business. Compare a saved message with the sender’s current address. Check eligible registered mailboxes too. Separate transactional messages.

Example — The email lists only a website. → The footer includes a valid postal address.

Expected observations — `postal_address_present=true postal_address_valid=true`. A mismatch gives WARN. [Source](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)

## security

### GAP-05 • Sign-in cookies have too little protection

Scope — HTTPS sign-in cookies

A cookie can keep someone signed in. Ask your developer which pages can use it and when it expires. Review a sample with the value removed. Check Secure and HttpOnly, the intended domain and lifetime, and the SameSite setting needed for sign-in across sites. Exclude preference cookies.

Example — Scripts on the page can read the sign-in cookie. → The browser keeps the sign-in cookie out of reach of page scripts.

Expected observations — `secure=true http_only=true scope_and_lifetime_reviewed=true same_site_reviewed=true`. A mismatch gives FAIL. [Source](https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Cookies)

### GAP-03 • The site warns about code but lets it run

Scope — Pages intended to enforce a script policy

Ask your developer which rules the browser enforces. A report can help with testing before you turn on blocking. Compare the intended Content Security Policy with the active response or page policy. Check that the tested restriction applies. A report-only policy can be appropriate during a trial.

Example — The browser reports code that breaks the site’s rules but still runs it. → After testing, the team tells browsers to block code that breaks the rules.

Expected observations — `enforced=true script_rule_active=true`. A mismatch gives WARN. [Source](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)

### GAP-04 • A shared system can save private pages

Scope — Sensitive account pages that should never be cached

Ask your developer how the site handles pages with personal information. Check a sample with private details removed. Read the final response headers. Check for Cache-Control with no-store. A private response can still be stored by a browser. Exclude public pages.

Example — A shared server can save a copy of an account page. → The page tells browsers and shared servers to skip saving a copy.

Expected observations — `no_store=true`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)

### GAP-06 • A secret appears in public code

Scope — Builds that send code to visitors

Ask which values visitors can see. If you spot a possible secret, tell the owner privately. Never copy it into a report or try it. Review the public file list and an existing redacted report. Confirm suspected findings with the owner. A public ID can be intentional. Never copy or test a secret.

Example — The site sends a secret key to every visitor’s browser. → The server keeps the key private. The browser gets only a public ID.

Expected observations — `confirmed_private_values=0`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)

### GAP-07 • Internal files go live by mistake

Scope — Sites with a public release folder

Review the list of files before you publish. Check that each file is meant for visitors. Compare the local file list with the release plan. Check for unintended archives, private notes and backups. Exclude downloads meant to be public. No live probing is needed.

Example — The public site includes a download of the team’s private code. → The team keeps that download in a private folder.

Expected observations — `unintended_public_files=0`. A mismatch gives FAIL. [Source](https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/02-Configuration_and_Deployment_Management_Testing/04-Review_Old_Backup_and_Unreferenced_Files_for_Sensitive_Information)

### GAP-08 • Error messages show private details

Scope — Sites with error pages or error responses

Read a sample error message. Does it give the next step and keep private information out of view? Avoid causing errors on the live site. Read saved error examples. Look for customer details, internal paths and stack traces. Check that the visitor has a safe next step. Do not cause errors on a live site.

Example — An error page shows a customer’s details and lines of code. → The page says “Please try again. If you need help, give support code 482.”

Expected observations — `private_details=0 stack_traces=0 recovery_shown=true`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html)

### GAP-12 • Email recipients cannot verify the sender

Scope — Bulk senders to personal Gmail addresses

Ask your email provider to show the results for a sample message. Check that the sender’s address matches a domain the provider verified. Read saved authentication results for direct mail. Check SPF, DKIM and DMARC and whether the From domain aligns through SPF or DKIM. DNS records alone are insufficient.

Example — The team has no record of sender checks for its newsletter. → A sample email passes the checks for the sender’s domain.

Expected observations — `spf_pass=true dkim_pass=true dmarc_pass=true aligned=true`. A mismatch gives WARN. [Source](https://support.google.com/a/answer/81126)

### SEC-01 • Visitors stay on an insecure page

Scope — Public websites offering HTTP and HTTPS

Check where an old HTTP link takes people before they enter any details. Read an approved redirect record. Check the final scheme and confirm no personal data is requested before the secure page loads.

Example — The HTTP address serves the signup form. → The HTTP address sends visitors to HTTPS.

Expected observations — `ends_on_https=true sensitive_form_on_http=false`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html)

### SEC-02 • A secure page loads insecure files

Scope — HTTPS pages with external resources

Look for insecure files on an otherwise secure page. Review saved browser warnings and resource addresses, including files blocked by the browser. Check the addresses after any redirects.

Example — The page asks for a script over HTTP. → The page loads all its files over HTTPS.

Expected observations — `insecure_resource_requests=0`. A mismatch gives FAIL. [Source](https://web.dev/articles/what-is-mixed-content)

### SEC-03 • The browser forgets to use HTTPS

Scope — Hosts ready for an HTTPS-only policy

Check whether browsers remember to use a secure connection. Read Strict-Transport-Security on a secure response. Check the lifetime. Review subdomains before including them. Preloading is optional.

Example — A secure host sends a policy that lasts zero seconds. → The host sends a positive lifetime after the team checks HTTPS coverage.

Expected observations — `max_age_seconds>0`. A mismatch gives WARN. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html)

### SEC-04 • The browser can guess a file’s type

Scope — Sites serving scripts or stylesheets

Check the file label and the rule against guessing. Compare Content-Type with the file and check X-Content-Type-Options for nosniff in saved headers.

Example — A script has the wrong file type and no protection against guessing. → The server sends the right type and asks browsers to use it.

Expected observations — `correct_mime=true nosniff=true`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)

### SEC-05 • Other sites can frame a private screen

Scope — Sensitive pages with framing restrictions

Check which sites may show sensitive screens inside their own pages. Compare the approved list with the active frame-ancestors response policy or suitable X-Frame-Options fallback. Allow required integrations.

Example — Any site may put the billing screen inside a frame. → Only approved sites can frame billing.

Expected observations — `unapproved_framing_allowed=false`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)

### SEC-06 • A link gives away a private address

Scope — Outgoing links from pages with sensitive paths

Check what another site learns when someone follows a link. Compare a redacted Referer sample with the intended Referrer-Policy. Consider browser defaults and link settings. Never record private query values.

Example — A partner receives the full address of a private search. → The partner receives only the site name.

Expected observations — `private_path_sent=false private_query_sent=false`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)

### SEC-07 • The session stays the same after sign-in

Scope — Services with guest and signed-in sessions

A session ID tells the site which visit is yours. Check whether the site replaces it when you sign in. Review the session lifecycle and an existing test result. Record only whether the ID changed and the old session ended. Never save IDs.

Example — The app keeps the guest session ID after login. → The app issues a new ID when the person signs in.

Expected observations — `id_rotated=true old_session_invalidated=true`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

### SEC-08 • Signing out leaves a session open

Scope — Server-managed login sessions

Check what the server does when a person signs out. Read the sign-out handler and a saved unit test. Verify that the server invalidates the session and the browser clears the cookie.

Example — Sign out clears the screen but leaves a server session active. → The server closes the session during sign-out.

Expected observations — `server_invalidated=true cookie_cleared=true`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

### SEC-09 • Idle accounts stay signed in too long

Scope — Sessions with an approved idle limit

Compare the actual time limit with the one the team chose. Use a saved session test with a simulated clock. Compare server expiry to the documented limit in seconds. Allow only documented exceptions.

Example — The screen times out while the server session stays active. → The server enforces the approved time limit.

Expected observations — `server_enforced=true seconds_over_limit=0`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

### SEC-10 • Reset links work more than once

Scope — Services using password reset links

Check the rules for password reset links. Review the reset policy and existing tests for expiry and reuse. Use results with all tokens removed. Do not request or try links.

Example — A used reset link stays active. → The link expires after one use or after its time limit.

Expected observations — `single_use=true expires=true`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html)

### SEC-11 • The server skips a permission check

Scope — Services with restricted actions

Compare the role list with the server rules for protected actions. Review the permission table and existing tests for allowed and denied roles. Check the default decision for roles without an entry.

Example — Only the page hides the admin action. → The server checks the person’s role before the action runs.

Expected observations — `uncovered_actions=0 default_deny=true`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

### SEC-12 • Uploads go straight into public storage

Scope — Sites accepting uploads that need review

Check where new files wait for approval. Review storage settings and the approval workflow. Confirm private staging and server checks against the allowed file types. Do not upload files.

Example — Every uploaded file gets a public link immediately. → Files stay private until the site checks and approves them.

Expected observations — `public_before_approval=false server_type_check=true`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

### SEC-13 • Logs keep private sign-in details

Scope — Services recording sign-in events

A log is a record of what happened on the site. Check which sign-in details it keeps. Read the logging rules and a sanitized test report. Count any password or raw session values retained. Do not collect or paste actual values.

Example — A log saves the whole sign-in request. → The log records the event without passwords or session values.

Expected observations — `logged_passwords=0 logged_session_values=0`. A mismatch gives FAIL. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

## performance

### GAP-09 • Visitors wait or see the page jump

Scope — Public pages with real visitor measurements

Check how fast the page loads, how quickly it responds and whether things move unexpectedly. Use real visits on phones and computers separately. Check the 75th percentile for phones and computers separately. Look for main content within 2.5 seconds (LCP), responses within 200 milliseconds (INP) and a layout shift score of 0.1 or less (CLS). Use real visits. Enter LCP and INP in milliseconds.

Example — On phones, the main image takes 4.2 seconds to appear at the 75th percentile. → On phones, that time drops to 2.1 seconds. Taps respond quickly and the page stays still.

Expected observations — `lcp_ms<=2500 inp_ms<=200 cls<=0.1`. A mismatch gives WARN. [Source](https://web.dev/articles/vitals)

### SPD-01 • The server takes time to respond

Scope — Pages with real visitor timing data

Check how long visitors wait for the first part of the page. Compare the 75th percentile time to first byte by device and region. Use 800 ms as a rough guide. Record redirects and network conditions.

Example — The first byte arrives after 1.4 seconds. → The first byte arrives after 0.6 seconds.

Expected observations — `ttfb_ms<=800`. A mismatch gives WARN. [Source](https://web.dev/articles/ttfb)

### SPD-02 • The main image waits for scrolling

Scope — Pages where an image is the largest visible item at load

Find the biggest image people see when the page opens. Does it start loading right away? Identify the LCP image in a recording. Check its loading attribute and request start. Exclude images below the screen.

Example — The first large photo uses lazy loading. → The browser starts loading the main photo right away.

Expected observations — `lcp_lazy=false`. A mismatch gives WARN. [Source](https://web.dev/articles/optimize-lcp)

### SPD-03 • The browser finds the main image late

Scope — Pages where a late image request delays LCP

Find when the browser learns the main image address. Compare the first HTML response with the request timeline. Check for an image source or matching preload. Confirm any delay before changing priorities.

Example — A script adds the main image after it downloads. → The first page response tells the browser which image to load.

Expected observations — `discoverable_in_initial_response=true`. A mismatch gives WARN. [Source](https://web.dev/articles/optimize-lcp)

### SPD-04 • Photos push text down

Scope — Pages with images that affect layout

Watch what moves while the images load. Use a layout shift recording. Check image dimensions or reserved space from CSS at each screen size. Count jumps caused by images.

Example — Text jumps when a photo arrives. → The page saves a space that fits the photo.

Expected observations — `image_layout_shifts=0`. A mismatch gives WARN. [Source](https://web.dev/articles/optimize-cls)

### SPD-05 • A banner moves the page

Scope — Pages that insert banners or embeds after load

Check where late messages and ads appear. Compare the layout before and after the insert. Count unexpected shifts in the recording. Exclude changes people requested.

Example — An ad arriving late pushes the article down. → The page keeps space for the ad.

Expected observations — `unexpected_insert_shifts=0`. A mismatch gives WARN. [Source](https://web.dev/articles/optimize-cls)

### SPD-06 • A long task blocks a tap

Scope — Recorded interactions delayed by script work

Look for work that holds up the next action. Inspect the main thread around the interaction. Record the longest contributing task in milliseconds. A task over 50 ms is a clue. Recheck the actual interaction too.

Example — A script runs for 180 ms while a tap waits. → Shorter tasks let the browser handle the tap.

Expected observations — `longest_contributing_task_ms<=50`. A mismatch gives WARN. [Source](https://web.dev/articles/optimize-long-tasks)

### SPD-07 • A button takes too long to respond

Scope — Pages with a recorded interaction

Measure how long it takes to see a change after a tap. Repeat the same task on the same device. Use 200 ms as a local investigation target. A single recording cannot establish the site’s INP.

Example — A filter takes 450 ms to show a change. → The result appears after 140 ms.

Expected observations — `interaction_ms<=200`. A mismatch gives WARN. [Source](https://web.dev/articles/optimize-inp)

### SPD-08 • Phones download oversized photos

Scope — Pages that offer photos in different sizes

Check which photo the phone actually downloads. Compare the selected source with the displayed width and screen density. Confirm the smaller version preserves quality and saves bytes. Allow browser reuse of cached files.

Example — A phone downloads the desktop photo even when a smaller copy fits. → The phone downloads a smaller photo with enough detail.

Expected observations — `avoidable_oversized_images=0`. A mismatch gives WARN. [Source](https://web.dev/learn/performance/image-performance)

### SPD-09 • Text files travel uncompressed

Scope — Large text responses to browsers that accept compression

Compare how many bytes the server sends and the browser reads. Review Content-Encoding and transferred bytes for HTML, CSS and scripts. Exclude tiny files, already compressed data and justified exceptions.

Example — A large script travels as plain text. → The server compresses the script before sending it.

Expected observations — `avoidable_uncompressed_responses=0`. A mismatch gives WARN. [Source](https://web.dev/articles/optimizing-content-efficiency-optimize-encoding-and-transfer)

### SPD-10 • Repeat visits download the same files

Scope — Public files intended for reuse

Compare two visits with the browser cache on. Compare two normal visits. Count full downloads of unchanged files the browser could safely reuse. Skip private files, forced reloads and small requests that check for updates.

Example — Each visit fetches the same unchanged logo again. → The browser reuses its saved copy.

Expected observations — `avoidable_repeat_downloads=0`. A mismatch gives WARN. [Source](https://web.dev/articles/http-cache)

### SPD-11 • Text stays hidden while a font loads

Scope — Pages using custom fonts for key text

Watch the first words appear on a slow connection. Compare the font request with a page recording. Check font-display and fallback fonts. Confirm the chosen fix also limits layout shifts.

Example — A slow font leaves a blank headline. → A backup font shows the words while the main font loads.

Expected observations — `blank_headline_due_to_font=false`. A mismatch gives WARN. [Source](https://web.dev/learn/performance/optimize-web-fonts)

### SPD-12 • A video downloads before anyone plays it

Scope — Optional videos without autoplay

Check what downloads before anyone presses play. Use the network timeline to separate the poster and basic file details from video data. Review preload settings and any planned buffering.

Example — An offscreen clip downloads in full on page load. → A still image appears until someone starts the video.

Expected observations — `unnecessary_video_bytes=0`. A mismatch gives WARN. [Source](https://web.dev/learn/performance/video-performance)

### SPD-13 • A distant map loads right away

Scope — Nonessential embedded frames well below the first screen

Check whether a distant frame competes with the first screen. Compare a request timeline with the frame position. Test deferred loading and confirm the frame still works. Browsers may load nearby items early.

Example — A map at the bottom delays the first screen. → The map loads as the visitor gets close.

Expected observations — `competing_offscreen_frames=0`. A mismatch gives WARN. [Source](https://web.dev/learn/performance/lazy-load-images-and-iframe-elements)

### SPD-14 • The first page loads tools no one opened

Scope — Pages with large optional features

Find which scripts the first screen really uses. Compare initial script coverage and the request timeline with an on-demand build. Check the first use of the feature too. Count only confirmed unnecessary initial downloads.

Example — A large editor downloads before anyone clicks Edit. → The editor loads when a visitor opens it.

Expected observations — `avoidable_initial_modules=0`. A mismatch gives WARN. [Source](https://web.dev/learn/performance/code-split-javascript)

## seo

### GAP-10 • The home page tells search engines to skip it

Scope — Public pages meant to appear on Google

Check whether settings from your test site carried over when you went live. A search engine still decides which pages to list. Read the final page and the X-Robots-Tag header. Check rules for all bots and Googlebot. A crawler must reach the page to see the rule. Exclude private pages.

Example — The live site tells search engines to leave it out of results. → The live site allows search engines to list the home page.

Expected observations — `meta_noindex=false header_noindex=false`. A mismatch gives FAIL. [Source](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

### SEO-01 • A public page returns an error

Scope — Live pages meant for Google Search

Check the response code behind a working public page. Read the final response after redirects. A 200 response is one requirement. It does not guarantee a listing.

Example — A product looks normal but returns status 500. → The working product page returns 200.

Expected observations — `http_status=200`. A mismatch gives FAIL. [Source](https://developers.google.com/search/docs/essentials/technical)

### SEO-02 • A crawl rule blocks public pages

Scope — Public URLs with crawl rules

Check whether Googlebot can request the pages you want people to find. Compare the exact host, path and applicable user-agent group in robots.txt with an approved crawl report. A crawl block does not guarantee removal from results.

Example — The live robots file blocks the whole catalog. → The rules allow search engines to read the catalog.

Expected observations — `googlebot_allowed=true`. A mismatch gives FAIL. [Source](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt)

### SEO-03 • A page points to the wrong main copy

Scope — Pages declaring a canonical URL

Check which web address the site suggests when more than one page has the same content. Compare the canonical target with the preferred version. Check that they cover the same content and the target is available for indexing.

Example — A product names the home page as its main copy. → The product names the matching product address.

Expected observations — `same_content=true target_indexable=true`. A mismatch gives WARN. [Source](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

### SEO-04 • Two signals name different main pages

Scope — Pages with more than one canonical signal

Look for conflicting suggestions about the preferred address. Compare HTML, HTTP Link headers and sitemap entries for the same content. Resolve conflicting targets. Google may choose a different URL.

Example — The page names one main address and the server names another. → Both point to the same main address.

Expected observations — `distinct_preferred_urls=1`. A mismatch gives WARN. [Source](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

### SEO-05 • The sitemap uses short paths

Scope — Sites publishing URL sitemaps

Check that every sitemap link includes the site address. Parse the location entries. Count relative or incomplete addresses. Use the preferred public host and scheme.

Example — A sitemap lists /shop without a site name. → The sitemap lists the full address with https and the host.

Expected observations — `relative_locations=0`. A mismatch gives FAIL. [Source](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

### SEO-06 • One sitemap is too big

Scope — Individual XML URL sitemaps

Check both the page count and the size before compression. Count the links and check the file size before compression. Split a file if it has more than 50,000 links or exceeds 50 MB (52,428,800 bytes). Measure each file separately.

Example — One sitemap contains 62,000 page links. → Two smaller sitemaps list the same pages.

Expected observations — `url_count<=50000 raw_bytes<=52428800`. A mismatch gives FAIL. [Source](https://www.sitemaps.org/protocol.html)

### SEO-07 • A page has no title

Scope — Public HTML pages

Read the page title in the browser tab. Inspect the title element after rendering. Ignore spaces when checking for empty titles. Review a representative page from each template.

Example — The browser tab has no page name. → The tab says Blue travel bag.

Expected observations — `title_characters>0`. A mismatch gives FAIL. [Source](https://developers.google.com/search/docs/appearance/title-link)

### SEO-08 • Different products share a title

Scope — Different public pages in one product family

Compare titles across different pages. Group titles by product and language. Exclude true duplicate URLs. Count different products that share the same generic title.

Example — Every product tab says Shop. → Each title names its product.

Expected observations — `generic_title_duplicates=0`. A mismatch gives WARN. [Source](https://developers.google.com/search/docs/appearance/title-link)

### SEO-09 • The search description is copied

Scope — Pages providing a search description

Check whether each description fits the page. Compare meta descriptions with the visible content. Count unrelated or copied descriptions across distinct pages. Google may choose a different snippet.

Example — Every recipe has the same site description. → Each recipe describes its own ingredients.

Expected observations — `unrelated_descriptions=0 duplicate_descriptions=0`. A mismatch gives WARN. [Source](https://developers.google.com/search/docs/appearance/snippet)

### SEO-10 • A menu item has no usable link

Scope — Menus meant to lead to indexable pages

Can a search engine follow the menu to the product? Inspect rendered navigation. Check for anchor elements with usable href destinations. Exclude buttons that only change a setting.

Example — A script opens a product when someone taps a box. → A normal link points to the product address.

Expected observations — `missing_link_destinations=0`. A mismatch gives FAIL. [Source](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

### SEO-11 • Links give no clue where they go

Scope — Links to related content

Read each link with the words around it. Check a sample of rendered link labels and nearby descriptions. Count destinations a reader cannot identify. Include image links.

Example — Every guide link says Click here. → A link says Read the returns guide.

Expected observations — `unclear_destinations=0`. A mismatch gives WARN. [Source](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

### SEO-12 • A public page has no way in

Scope — Public detail pages in a multi-page site

Check whether people can reach the page from another page. Compare a complete internal link export with the list of pages. Exclude entry pages. An incomplete crawl needs review.

Example — The only way to find a guide is to know its address. → A related help page links to the guide.

Expected observations — `internal_incoming_links>0`. A mismatch gives WARN. [Source](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

### SEO-13 • A missing page looks successful

Scope — Removed pages without a replacement

Check what the server says when a page is gone. Compare an existing missing-page response with its message. Use 404 or 410 for a genuinely missing resource. Review moved content separately.

Example — An unknown address shows an error but returns 200. → The missing page returns 404.

Expected observations — `http_status=404/410`. A mismatch gives FAIL. [Source](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)

### SEO-14 • A permanent move looks temporary

Scope — Permanent server redirects

Check how the site tells search engines that a page moved for good. Compare a saved redirect record with the move plan. Check for a 301 or 308 response and the correct destination. Exclude temporary moves.

Example — An old address uses a temporary 302 redirect for a permanent move. → The old address sends a permanent 301 redirect.

Expected observations — `http_status=301/308 intended_destination=true`. A mismatch gives FAIL. [Source](https://developers.google.com/search/docs/crawling-indexing/301-redirects)

### SEO-15 • The phone page leaves out main content

Scope — Sites serving different mobile layouts

Compare what visitors can read on a phone and a computer. Compare rendered headings, main copy and product facts. Allow different layouts and expandable text. Count missing content only.

Example — The phone page drops half of the product details. → Both versions include the same key information.

Expected observations — `missing_mobile_sections=0`. A mismatch gives WARN. [Source](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing)

### SEO-16 • Language versions point only one way

Scope — Sites using hreflang

Check the links between translations. Compare language and region entries across versions. Check self references and return links. Count missing pairs per group.

Example — English links to French but French never points back. → Each version lists itself and the other language.

Expected observations — `missing_self_links=0 missing_return_links=0`. A mismatch gives WARN. [Source](https://developers.google.com/search/docs/specialty/international/localized-versions)

### SEO-17 • Search details disagree with the page

Scope — Pages with structured data

Compare the facts written for search engines with what people see. Read the JSON-LD or other markup next to the rendered page. Compare names, prices and availability for the same item and time. A valid format alone is insufficient.

Example — Search data says the product is in stock. The page says sold out. → The visible page and product data agree.

Expected observations — `contradictory_facts=0`. A mismatch gives FAIL. [Source](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

### SEO-18 • Search engines miss product photos

Scope — Images meant to appear in Google Images

Check how the main image appears in the page code. Inspect the rendered image and its src address. Check the fallback inside picture elements too. Ignore decorative backgrounds.

Example — The only product photo is a background decoration. → The product photo uses an image element with a source.

Expected observations — `undiscoverable_primary_images=0`. A mismatch gives WARN. [Source](https://developers.google.com/search/docs/appearance/google-images)

### SEO-19 • Later results need a button click

Scope — Lists with more than one page of indexable content

Check how people and search engines reach later results. Skip this if the list is only a filter on one page. Review each transition except the final page. Check for a crawlable next link and an address that works on its own. A fragment alone is insufficient.

Example — The next group of results appears only after pressing Load more. → A link opens a separate address for the next group.

Expected observations — `missing_next_links=0 unusable_page_urls=0`. A mismatch gives WARN. [Source](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)
