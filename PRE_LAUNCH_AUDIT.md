# The Digital Bloom pre-launch audit

**Audit completed** 2026-12-02 14:21 UTC

**Scope** Repository working tree, local full-site development preview, local Coming Soon production build and read-only public domain and checkout checks.

## 1. Executive summary

**Launch readiness 56/100. NOT READY TO LAUNCH.**

The site has a consistent lotus identity, understandable service categories, published package prices, and a shared inquiry form whose mocked tests pass. Releasing the current full site would allow customers to pay for five scheduled services before their dates are confirmed. The three marketing signup forms cannot distinguish an upstream HTTP rejection from an accepted request. Every public service, contact and legal URL tested also starts with HTTP 404, even where the browser can recover through JavaScript. These are customer and launch risks independent of visual polish.

### 2. Score and rationale

| Area | Score | Rationale |
|---|---:|---|
| Copy, brand and first visit | 13/20 | Coherent styling and visible service choices. Repetitive messaging and mixed priorities obscure what is available now. |
| Navigation, forms and technical QA | 13/20 | Successful build, lint and mocked inquiries. Signup feedback and routing remain unreliable. |
| Payment, policies and operational trust | 7/25 | Clear package prices and checkout destinations. Scheduling, refunds, handoffs and production fulfillment remain unresolved. |
| Responsiveness and accessibility | 13/20 | Strong layout fundamentals and keyboard controls. Confirmed contrast defects and limited assistive-technology coverage. |
| SEO, performance and releases | 10/15 | Working domain, social image and build. Route status, metadata, payload and deployment checks need work. |
| **Total** | **56/100** | A critical payment finding independently blocks launch. |

## 3. Page-by-page review

| Page or surface | Customer assessment and related findings |
|---|---|
| Coming Soon `/` | A visually coherent single-purpose signup. The pitch emphasizes automation, which the active paid catalog does not sell as a distinct service. Privacy and routine email help are absent before submission. DB-03, 06, 14, 19. |
| Full home `/`, `#top`, `#beauty`, `#community` | The hero and four service shortcuts give visitors a starting point. The navigation puts a survey and a product waitlist alongside paid services. Beauty research and community signup need clearer labels. DB-03, 09, 15, 19. |
| Services `/services` | Cards and imagery explain the four service areas and link to details. Repeated Learn More labels and a second Academy promotion compete with the main comparison. DB-02, 10, 16. |
| Website Design & Development | Template packages $249/$699/$1,199 and custom packages $499/$1,299/$2,499+ differentiate by scope, pages and revisions. The $49 audit has a correct $699 − $49 = $650 example with eligibility explained. The “Book” promotion starts an inquiry, and the direct purchase handoff is unclear. Repair and care terms need confirmation. DB-04, 05, 11, 12. |
| Virtual Meeting & Webinar Support | Fixed event packages $65/$125/$249, monthly support and admin tiers are present. Event authorization and permissions are mentioned. Stripe descriptions need scope alignment. A customer can pay before the company confirms staffing and the event date. DB-01, 05, 12, 16, 23. |
| Creator & Streamer Support | $35 one-hour and $85 up-to-three-hour packages plus $299/month. Platform limitations and the absence of guaranteed follower growth are clear. First-time users need the moderation role and setup process in plain language. DB-01, 05, 12, 16. |
| Senior Digital Safety Academy | The Stop, Verify, Protect framework is practical. Private coaching and workshops can be requested, while classes and the four-course series are aspirational. Priced classes, active-looking inquiry actions and the interest-list label blur the distinction. DB-07, 16, 19. |
| Contact `/contact#inquiry` | Labeled fields, inline validation, package preselection, an email fallback and a separate community signup are good foundations. The customer still lacks an approved response time and a clear handoff to booking, quote or fulfillment. DB-04, 08, 15. |
| SkinSense `/#skinsense-waitlist` | Separate consent and an optional interest field suit a waitlist. The same personalized-insights promise repeats, and product showcase imagery can suggest a finished product. The terms already describe its development status. DB-03, 06, 15, 17. |
| Privacy `/privacy` | Has an effective date, retention language, choices and a contact address. The provider description emphasizes Payhip and hypothetical analytics over the services accepting data today. DB-02, 06, 13. |
| Terms `/terms` | Existing language covers education, third-party services and beauty consultations. Its cancellation language cannot be assumed to cover newly listed live services or website deposits. DB-01, 05, 13. |
| Error/legacy routes | The custom 404 provides a return link. `/#shop` leads to Services. No active shop modal or checkout modal appears in the routed JSX. FAQs use native disclosures. Old Payhip cards and placeholder products remain in source. DB-02, 18. |

## 4. Issue inventory

**Evidence labels** Rendered means observed in the browser. HTTP denotes read-only response checks. Source denotes code-confirmed behavior or content. Owner verification denotes a launch gate that requires operational access.

| ID / severity | Surface and location | Evidence and customer impact | Recommended correction |
|---|---|---|---|
| DB-01 **P0** | Scheduled checkout · `src/components/PackagePayment.jsx:12–20`, `src/config/paymentLinks.js:21–104`, `src/pages/ServicePages.jsx:298–299,349–350` | Source and link checks. The five scheduled cards display an unrestricted Stripe link next to “Confirm availability before purchasing.” An unconfirmed customer can initiate checkout and the site has no date-selection or confirmation gate. Customers can pay for a date or platform the business cannot support. | Make the inquiry/availability check the first step for scheduled services. Share checkout after date, platform, staff and scope are confirmed. Publish approved cancellation, refund and rescheduling terms before checkout. |
| DB-02 **P1** | Public routes, unknown slugs and recovery · `public/404.html:6–16`, `src/routeRecovery.js:3–24`, `src/App.jsx:445–448,631`, `src/pages/ServicePages.jsx:424–447` | HTTP and rendered. All eight direct content routes return 404 before the JavaScript recovery. In local Vite, mistyped top-level and service URLs show Home and Services with successful responses. Search previews, crawlers and customers without JavaScript receive the wrong result. Two route allowlists can drift. | Serve each public path as successful HTML with route metadata, preserve query/hash on normalization, and let nonexistent paths return a real 404 with a recovery link. Verify on the actual hosting configuration. |
| DB-03 **P1** | Coming Soon, Community and SkinSense signups · `src/pages/ComingSoon.jsx:19–45`, `src/App.jsx:312–337,567–590` | Source and intercepted form tests. All use opaque cross-origin responses and advance to sent after a resolved fetch, without checking acceptance. Upstream failure can discard data while implying follow-up; none sets a request timeout. | Use a provider response that confirms acceptance. Preserve inputs on failure and distinguish timeout, rejection and confirmed receipt. Confirm separate signup sources, consent recording and unsubscribe delivery. |
| DB-04 **P1** | Inquiry delivery · `src/components/submitInquiry.js:3–21`, `src/components/ServiceInquiry.jsx:53–62,122–127`, `.github/workflows/deploy.yml:30–33` | Source, automated mocks, owner verification. Deployment supplies Formspree while a vanilla local full-site run has no environment value. Successful 2xx with invalid or empty JSON is also treated as sent. Live inbox delivery, sender notifications and spam handling were not tested. | Require the provider's documented positive acknowledgement, validate build-time config for release, then perform an owner-controlled delivery smoke test and verify the fallback mailbox. |
| DB-05 **P1** | Payment policies and post-payment handoff · `src/pages/ServicePages.jsx:122–185,225–231`, `src/components/PackagePayment.jsx:14–20`, `src/App.jsx:47–51` | Source/owner verification. No published sequence explains Health Check URL intake, confirmed delivery window, receipt/support, or who sends a project deposit and balance invoice. “Refund eligibility may vary” leaves scheduled jobs and deposits unresolved. No in-app receipt, calendar or fulfillment confirmation exists. | Publish approved fulfillment and refund terms beside checkout. Define invoice timing, quote acceptance, scope approval, supported Stripe receipt/return behavior, contact route and audit-credit application. |
| DB-06 **P1** | Privacy at collection · `src/pages/ComingSoon.jsx:76–96`, `src/App.jsx:26–39,355–386,694–705`, `src/components/ServiceInquiry.jsx:121` | Source. Coming Soon collects identifying information with no privacy link and overlays the legal routes. Community and SkinSense lack a policy link near consent. Privacy mentions Payhip and possible Calendly but does not name the active Stripe, Formspree and Google integrations. | Make privacy information readable in Coming Soon mode, link it where information is collected, and have the owner confirm actual processors, purposes, retention, deletion, unsubscribe and any survey data collection. |
| DB-07 **P1** | Academy availability and interest list · `src/pages/ServicePages.jsx:388–417`, `src/pages/ServiceDetailHero.jsx:38–41`, `src/pages/serviceData.js:145–166`, `src/components/ServiceInquiry.jsx:127` | Source. “Join Interest List” opens an ordinary inquiry whose confirmation says it does not confirm an interest-list subscription. Proposed classes show prices alongside services available by request. A visitor may assume enrollment is available. | Use “Ask about future classes” for the existing inquiry. Label planned classes at the card and visually distinguish them from owner-confirmed bookable workshops or coaching. |
| DB-08 **P2** | Inquiry phone validation and errors · `src/components/ServiceInquiry.jsx:34–45,66–74,118–119` | Source. The phone pattern accepts seven punctuation characters such as `-------`. The visitor can choose Phone while email is still required with no explanation. Editing another field clears the submission error while leaving the reason for failed delivery unclear. | Validate a reasonable digit count and legitimate separators, explain why email is required, and preserve the delivery error until acknowledgment or retry. |
| DB-09 **P2** | Primary navigation and footer · `src/App.jsx:64–70,597–627,712–715`, `src/pages/ComingSoon.jsx:91–96` | Source/rendered. The highest-prominence header action is the newsletter. The external Beauty + AI Survey occupies a primary slot, Academy is repeated under Services, and social links disappear after launch. “Contact” and footer email remain useful. | Put the service/inquiry path first, keep the research invitation in its relevant section and retain confirmed business socials in the footer if intended. |
| DB-10 **P2** | Services comparison · `src/pages/ServicePages.jsx:55–69,448–462` | Source/rendered. “Practical support. Real progress.” and identical “Learn More” links name no service in isolation, which slows scanning and reduces link clarity in assistive technology. The Academy appears twice. | Use a descriptive heading and service-specific links. Keep the second Academy promotion only if it gives meaningful information beyond the card. |
| DB-11 **P2** | Website Health Check CTA · `src/pages/ServicePages.jsx:123–126,176–184,460–461` | Source/rendered link destination. “Book My $49 Website Health Check” opens an inquiry. Checkout is in another section. Eligibility is explained below a heading that first implies broad application. | Use “Ask about the $49 Website Health Check” for inquiry and make the one purchase path easy to locate. State the eligibility upfront. |
| DB-12 **P1** | Package scope, quote and recurring billing · `src/pages/serviceData.js:43–188`, `src/pages/ServicePages.jsx:75–90,196–205,227–230` | Source. Published `$+` prices are treated as quote-only, while other non-Stripe packages say “Ask about.” Website timing begins at an unspecified milestone. Monthly allowances omit how unused time, renewals and cancellation work. Admin On-Demand implies $80 minimum. Creator portfolio and website Starter share $249 with no comparison. | Mark USD consistently, explain scope and minimums, publish approved triggers, add-on billing and recurring terms, and clarify which package needs a quote vs. a fixed-price purchase. Keep prices as approved. |
| DB-13 **P1** | Legal/support consistency · `src/App.jsx:26–60,407–415,712–715`, `src/pages/ContactPage.jsx:19–25` | Source/owner verification. Policies cite legacy offers and Payhip, while current checkout uses Stripe. Support@ is plain text in the policies and differs from the public hello@ route. No verified seller identity or monitored recovery process was available. No testimonials or proof of invented credentials were found on reviewed customer pages. | Confirm seller identity, approved effective dates, mailbox roles and actual policy coverage. Add clickable customer support and any owner-approved credentials or representative work. |
| DB-14 **P1** | Coming Soon contrast · `src/pages/ComingSoon.module.css:7–8,22–24,33–36` | Calculated from authored opaque colors. White on `#E83E5B` is approximately 3.98:1 for the small button label, below WCAG 1.4.3's 4.5:1. The `#36383d` control frame contrasts at approximately 1.56:1 against `#141518` and supplies the primary boundary, below 1.4.11's 3:1. | Darken the pink behind white text or use an approved dark label and lighten input borders. Check default, hover and focus states against their effective background. |
| DB-15 **P2** | Home, Contact, SkinSense and consent copy · `src/App.jsx:636–705`, `src/pages/ContactPage.jsx:11–24`, `src/App.jsx:345–379` | Editorial review. “Practical,” “thoughtful,” “growth” and personalized insights repeat. Home, community and Contact hero copy overlap, and decorative line breaks can concatenate words in DOM text. | Keep the voice and illustrations, reduce repeated sentences, use one clear value proposition per section and apply visual wrapping through CSS or explicit spaces. |
| DB-16 **P2** | Service vocabulary and alignment · `src/pages/ServicePages.jsx:195–200,257–262,310–346,382–397`, `src/pages/serviceData.js:21–40`, `src/pages/servicePresentation.js` | Editorial review. “Stream Mod,” “breakout assistance,” “scoping,” “custom-coded” and “multifactor authentication” assume knowledge. Descriptions switch between fragment-heavy tables and longer marketing sentences. Academy naming and capitalization vary by context. | Define unfamiliar terms at first use and use sentence case outside proper names. Make package inclusions and next actions parallel. |
| DB-17 **P1** | SEO and social sharing · `index.html` (head), `src/App.jsx:475–486`, `public/404.html:5–12` | HTTP/source. No canonical, sitemap or robots file was present. Missing robots.txt alone does not block indexing. Descriptions and OG data begin generic and are altered by JS. The SkinSense hash shares the homepage URL for crawlers. No tracked noindex directive surfaced. | Deliver route-specific server/static titles, descriptions, canonicals and share metadata. Add a sitemap for canonical HTTP 200 pages and verify launch indexing headers and Search Console. Decide whether SkinSense needs a public crawlable page. |
| DB-18 **P2** | Unused code and deployment payload · `src/App.jsx:73–305`, `src/routeRecovery.js:28–30`, `package.json:14–17` | Build/source. Archived shop branches and placeholder copy inflate artifacts and maintenance risk. Six Payhip links are stored but no active shop route exposes them. No application use of the `run` dependency was identified. The built tree was about 20 MB. | Remove dead imports and storefront code once retirement is confirmed. If retained, keep it out of the customer artifact. Confirm and remove unused dependencies in a separate approved change. |
| DB-19 **P2** | Visual weight, text and image performance · `src/index.css:1`, `src/pages/ComingSoon.jsx:3–4,94–95`, `src/pages/ComingSoon.module.css:29–35`, `src/App.jsx:668–675`, `index.html` (favicon link) | Build/source/visual review. Tiny social icons load a 2.65 MB Instagram PNG. Beauty and SkinSense images are about 2.06 MB and 1.67 MB. The favicon is a 406 kB PNG despite a lightweight SVG in public assets. Several Coming Soon labels are around 12 px; that alone is not a WCAG failure but is difficult for some users. | Compress/raster-size the images for their rendered sizes, use a small branded favicon, and increase critical label and consent text for readability. Retain current palette, layout and wordmark. Measure mobile LCP and transfer after optimization. |
| DB-20 **P2** | Test and deployment safeguards · `.github/workflows/deploy.yml:4–9,28–40`, `playwright.config.js:3–10`, `tests/inquiry.spec.js:4–9` | Source and test run. Main-branch deploy builds and publishes without lint or test gates. The existing suite is intentionally scoped to mocked inquiry behavior and depends on supplying the mock-target endpoint to the dev server. It lacks route, signup, payment gating and production-mode coverage. | Add configured CI checks before deployment and a preview artifact smoke test covering direct links, mode, signup failures and paid CTA behavior. |
| DB-21 **P2** | Public development preview · `vite.config.js`, `src/main.jsx:9–25`, `COMING_SOON.md` (development preview section) | Session evidence. The prior public Codespaces port exposes the development preview and has live checkout URLs in dev. Preview is a tab flag, not access control. Production ignores the flag. | After stakeholder review, make the Codespaces port private or stop its server. Use a restricted staging route with mock payment options for repeat release reviews. |
| DB-23 **P1** | Stripe merchant name, tax and scope · `src/config/paymentLinks.js:21–70`, `src/pages/serviceData.js:97–112` | Rendered Stripe summaries. Checkout shows “Pay THEDIGITAL” and “Enter address to calculate” tax. Meeting checkout summaries emphasize setup, screen sharing and troubleshooting while site cards list chat monitoring, polls, breakout rooms, recording and reporting in different combinations. This can create uncertainty about seller identity, final total and actual entitlement. | Confirm the intended Stripe display name and tax treatment with the owner. Align the checkout and site deliverables before accepting payment. |
| DB-22 **P3** | 404, footer, legal readability · `public/404.html:5–16`, `src/App.jsx:398–425,712–715` | HTTP/source. Unknown production paths get a generic minimal page. Main footer year is hardcoded while Coming Soon calculates it. Long policy text is harder to navigate on mobile. | Add the site identity to the fallback, use the common footer year, and use a short jump list if the policies stay long. |

Accessibility criteria reference. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## 5. Recommended copy revisions

These are proposals. Bracketed values require owner approval.

| Location / issue | Current wording | Proposed wording |
|---|---|---|
| Coming Soon · DB-15 | “Practical technology. Thoughtful growth.” plus “Something new is blooming.” | Keep the brand headline. Follow with “Digital Bloom helps businesses build websites and run online events, supports livestream creators, and teaches practical online safety.” |
| Home · DB-15 | “Practical digital solutions for businesses, creators, and everyday people.” | “Get help building a website, running an online event, moderating a livestream, or staying safe online.” |
| Community · DB-15 | “We’re growing something.” / “Grow With Us” | “Get Digital Bloom updates” / “Sign up for updates” |
| Services · DB-10 | “Practical support. Real progress.” / “Learn More” | “Explore our services” / “View website packages,” “View meeting support packages,” “View livestream support,” and “Explore the Academy.” |
| Website credit · DB-11 | “Your $49 Could Go Toward Something Bigger.” | “Apply your $49 audit fee to a qualifying website project.” |
| Website credit · DB-11 | “Book My $49 Website Health Check” | “Ask about the $49 Website Health Check” |
| Website offer · DB-16 | “Every website package includes mobile responsiveness, basic SEO, contact forms, and launch assistance.” | “Each website package includes a layout that works on phones, basic search setup, a contact form, and help launching your site.” |
| Meetings · DB-16 | “participant admission, chat/Q&A moderation, … breakout assistance” | “We can admit guests, manage chat and audience questions, and help run small-group sessions.” |
| Scheduled checkout · DB-01 | “Confirm availability before purchasing.” / “Pay Now” | “Request availability” / “We’ll confirm the date and scope before sending a payment link.” Use after the workflow is approved. |
| Creator · DB-16 | “A Stream Mod in your corner” | “A live chat moderator for your stream” |
| Creator · DB-16 | “Keep Your Stream Engaging, Positive and On Track.” | “Keep livestream chat welcoming and on topic.” |
| Academy · DB-07, DB-16 | “Four proposed courses · coming soon” / “Join Interest List” | “Planned classes. Dates to be announced.” / “Ask about future classes” |
| Academy · DB-16 | “phishing … multifactor authentication” | “fake messages that try to steal information … using a second step to sign in safely” |
| Contact · DB-15 | “Let's Grow Something Together.” | “Tell us what you need help with.” |
| Inquiry · DB-04 | “We’ll follow up using your preferred contact method.” | “We’ll reply by [approved response window] using your preferred contact method. We’ll confirm any quote, booking, or payment separately.” |
| SkinSense · DB-15 | “Personalized skincare insights powered by practical technology.” | “SkinSense is a skincare technology project in development. Join the waitlist for news about testing and launch.” |

## 6. Links, interaction and browser test results

### Public link checks

| Target | Observed result |
|---|---|
| Homepage | HTTP 200. HTML references the Coming Soon build bundle. |
| `/services`, four service pages, `/contact`, `/privacy`, `/terms` | Each direct HTTP request returned initial 404 with the recovery page. |
| `/robots.txt`, `/sitemap.xml`, unknown route | HTTP 404 for each. |
| `/digital-bloom-social.png`, `/404.html` | HTTP 200. |
| Beauty + AI Survey | HTTP 200, page titled “Beauty Business, Technology & AI Survey (2026).” No response submitted. |
| Instagram | HTTP 200, HTML title names the expected @thedigitalbloom.hq account. Interactive sign-in-dependent features were outside scope. |
| Facebook | HTTP 200 after redirect to the Digital Bloom profile path with the expected ID. |
| Email actions | Source and rendered href review. An installed mail client, mailbox delivery and monitored inbox were not verified. |
| Six legacy Payhip URLs | HTTP 403 from this environment. May be a provider/client restriction. These were checked because they remain in source, and are not reachable through the active shop bookmark. |
| All six configured Stripe destinations | Each hosted link returned HTTP 200. Desktop Chromium displayed all six expected product names and base amounts. Stripe showed tax calculated after entering an address. The checkout merchant label was “THEDIGITAL.” No customer information, card details or payments were submitted. |

| Stripe source | Expected package and price | Availability |
|---|---|---|
| `src/config/paymentLinks.js:8` | Website Health Check · $49 USD | Direct |
| `src/config/paymentLinks.js:25` | Meeting Essentials · $65 USD | Scheduled |
| `src/config/paymentLinks.js:42` | Webinar Pro · $125 USD | Scheduled |
| `src/config/paymentLinks.js:59` | Virtual Event Plus · $249 USD | Scheduled |
| `src/config/paymentLinks.js:76` | Starter Mod · $35 USD | Scheduled |
| `src/config/paymentLinks.js:93` | Dedicated Mod · $85 USD | Scheduled |

Embedded verification metadata dates from October 27, 2026. It is an assertion plus a URL/price match, not a live availability check. No dashboard, taxes with customer location, receipts, refunds, purchase notifications or fulfillment were tested.

### Browser and form checks

The repository's eight existing Playwright checks passed after Chromium and its system libraries were installed and the mocked Formspree endpoint was configured. They exercised missing fields, conditional phone, package payload, duplicate prevention, success, rejected-success response, validation, rate limit, server/network errors, retry, missing configuration, timeout simulation and mobile fit. No requests reached the real inquiry endpoint.

- Local Chromium rendered the full homepage, Services, all four details, Contact, Privacy, Terms, the SkinSense waitlist and Coming Soon at 320, 375, 768, 1024 and 1440 CSS pixels. The sweep also included unknown paths and the legacy Shop route. No document-level horizontal overflow, failed image decode, page error or failing response was logged in that sweep. This does not establish that all content is free of local clipping or that every focus/touch target meets AA.
- Collected 66 unique href values across both site modes and fixture routes. The scripted sweep of slash-prefixed links logged no failures on direct load or expected anchor presence. It exercised query-based package selections, both policies, main sections and the SkinSense renderer. Link discovery includes external and same-document URLs. It does not imply that 66 separate user clicks were performed.
- Reviewed desktop and narrow mobile captures of representative surfaces. The full site retains the dark canvas, magenta accents, serif display headings and wordmark. Coming Soon has a separate sans-serif display treatment and brighter CTA. Academy's mobile content reflows naturally, though its long headline and breadcrumb push key actions down on a small display. Shared hero and package actions are visibly consistent. The hero image cropping on desktop stays within the decorative portion of the image.
- Keyboard sampling verified the home skip link reaches main content, opening the mobile menu by keyboard focuses Home, Tab advances to Services, Escape restores focus to the toggle, and a website FAQ opens with Enter. Active focus handling, sticky header coverage, screen reader announcements and target-size spacing need wider manual testing against WCAG 2.2 criteria 2.4.7, 2.4.11, 2.5.8 and 4.1.3. - All three signup forms showed a sent state when the intercepted Google request returned HTTP 500. All three showed their fallback error when the request was aborted. Community and SkinSense also failed form validity with consent unchecked. No signup request reached Google.
- On both the local production build and public domain, the homepage, website detail, Contact, Privacy and Terms rendered Coming Soon with both the full-preview URL parameter and a seeded session flag. Public deep links recovered to Coming Soon following the initial 404 response. Local Vite preview responded with 200 through its fallback, so its HTTP status should not be used as evidence of GitHub Pages route health.

No Safari, Firefox, physical device, screen reader, production performance profile or real delivery test was performed. A CSS contrast spot check and keyboard sampling are evidence of particular findings, not an accessibility conformance claim.

## 7. Customer journey assessment

1. **New visitor looking for practical help.** The service strip and catalog answer what is available. The high-attention newsletter, survey and coming products make selecting a path slower. Prioritize service browsing and inquiry as two distinct actions.
2. **Website buyer.** The price and rough scope are visible. The path diverges into direct payment for the audit and inquiry for builds. Customers need a one-screen explanation of what to send, when the clock begins, how credits apply and how quotes/deposit/balance are collected.
3. **Event host or streamer.** Package comparison works. Date or platform mismatch after payment is the biggest preventable abandonment and dispute risk. Confirmation of availability should precede payment.
4. **Older adult or caregiver.** The concrete safety framework helps. A first-time visitor needs to see what can be requested today, who can help them and what information they should avoid sending. Planned group classes should be clearly labeled alongside pricing.
5. **Visitor asking for help after paying.** An email address exists, but no receipt or publicly described escalation path was verified. The pay button should carry or link to approved next steps, terms and support contact.
6. **Visitor joining an update list.** Consent is explicitly requested. The UI must independently confirm processing and preserve data when it cannot, with the relevant privacy notice visible before submission.

## 8. Technical and production build results

- `npm run build` succeeded. Vite 8.3.5 transformed 51 modules. JS was about 231 kB raw/73 kB gzip and CSS about 66 kB raw/13 kB gzip. `dist` was approximately 20 MB including assets. These are build sizes, not measured transfer timings or Core Web Vitals.
- `npm run lint` succeeded. The test runner emitted an environment color warning only on the successful rerun. Initial Playwright attempts could not execute browser assertions because the browser and then its dependencies were missing. After installing those prerequisites, eight tests passed.
- `npm audit --json` reported zero known advisories for the resolved dependency tree at audit time. This does not assess application or provider security.
- A tracked-text pattern scan found no matches for common private key, AWS access key, GitHub token and private Stripe-key formats. This was scoped to tracked application/config/document text, without secret-store, repository history or provider dashboard access. Public Stripe URLs, Formspree IDs and the Google Apps Script URL are intentional browser endpoints. Vite `VITE_*` values are public, so nothing confidential belongs there.
- Production uses GitHub Pages, Node 22 in CI and the configured Formspree endpoint. The local host used Node 24.22.2. No build used a changed launch flag. No release artifact was uploaded. Full-site rendering was tested under the development toggle only. The current launch flag is `true` in `src/config/siteMode.js:2`; `src/main.jsx:9–28` guards the tab switch with Vite DEV and chooses the rendered site. Release requires changing the flag following approval, rebuilding with the production endpoint and validating that exact artifact.
- Review included tracked source/components, styles, configuration, asset inventory, deploy and test files and the production HTML. Historical notes and design references provided context only. No server implementation for Google Apps Script, dashboard settings or private back-office workflow was available. The working tree already contained unrelated lockfile and historical-audit changes. During review, `index.html` gained three leading blank lines outside the audit work. That change does not change head content and was left intact.

## 9. Owner decisions

- Approve scheduled-service availability gating and decide which five scheduled Stripe links remain usable once staff and dates are confirmed.
- Confirm cancellation, no-show, refunds, recurring service renewals, unused hours, taxes/fees, deposit handling, scope changes, audit-credit treatment and remaining balance mechanics.
- Confirm Health Check turnaround and URL intake, approved inquiry response time, how receipts and instructions are delivered, and who owns payment and inquiry notifications.
- Confirm the monitored hello@ and support@ inboxes, displayed legal business identity and support information.
- Confirm current list provider/processors, privacy disclosures, retention/unsubscribe, whether the Beauty survey is still open, and whether Payhip/Calendly belong in the policies.
- Decide which Academy offerings can be requested today, which amounts are indicative and whether a real interest list is operated. Confirm how SkinSense should be described at launch.
- Approve the copy changes and choose a hosting/static-route approach that produces successful direct-load responses.

## 10. Prioritized remediation

| Priority | Work | Acceptance evidence |
|---|---|---|
| First | Close DB-01 and DB-05 before exposing payments. | Scheduled checkout cannot be entered from the site until availability is confirmed. Approved terms and fulfillment steps are visible. |
| Before go-live | Fix DB-02 to DB-07, DB-12 to DB-14, DB-17 and DB-23. | Direct routes return 200 with correct HTML. Provider-approved tests prove inquiry and list delivery. Payment, support, privacy and Academy text match actual operations. Contrast meets tested AA thresholds. |
| Release candidate | Address DB-08 to DB-11, DB-15 to DB-16 and DB-19 to DB-21. | Plain-language journey, functional CTA labels, keyboard and small-viewport checks, protected staging, and passing release gates. |
| Follow-up | Retire confirmed archived code and tidy fallback/typography details. | Smaller artifacts and source with no unreachable customer-facing placeholder content. |

## 11. Go-live checklist

- [ ] Approve all P0/P1 corrections and owner decisions affecting checkout, privacy and contact.
- [ ] Confirm all six Stripe products, USD totals, seller identity, availability flow and post-payment instructions. Verify via owner-approved Stripe test mode without using a live payment.
- [ ] Verify owner receipt, acknowledgment and error recovery for inquiries and each active list. Validate spam handling and unsubscribe.
- [ ] Publish approved policies, support contact and customer expectations at the point of collection or purchase.
- [ ] Confirm eligible public URLs serve HTTP 200 and real misses return 404. Verify mobile bookmarks, query strings, audit inquiry preselection and fragment destinations.
- [ ] Retest keyboard focus and menu behavior, manual contrast, zoom/reflow and representative screen reader journeys on the release build.
- [ ] Check homepage/service social cards, sitemap, robots and effective indexing headers.
- [ ] Build on the release Node version, run lint/test/advisory checks and validate the exact production artifact.
- [ ] With approval, change `COMING_SOON_ENABLED` to `false` and rebuild. Verify default full-site rendering, privacy/terms, actual service configurations and that the dev override cannot change production modes.
- [ ] After approved deployment, smoke-test the custom domain, support route and checkout landing pages, then restrict the temporary public preview. Retain a rollback artifact.

## Final launch recommendation

**NOT READY TO LAUNCH**
