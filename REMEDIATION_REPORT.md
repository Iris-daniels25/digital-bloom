# Digital Bloom pre-launch remediation report

**Original readiness 56/100. Updated readiness 77/100.**

**Recommendation: NOT READY TO LAUNCH.**

The isolated release candidate resolves the storefront problems under repository control. Previously public Stripe links may still accept payment directly until deactivated in Stripe. Live inquiry receipt, approved purchase terms, Stripe operations, and the eventual GitHub Pages deployment still need verification.

| Area | Before | After | Basis |
|---|---:|---:|---|
| Copy, brand and first visit | 13/20 | 18/20 | Commercial navigation, clear service names and prices, accurate buttons and planned-offer labels. |
| Navigation, forms and technical QA | 13/20 | 17/20 | Generated pages and genuine static 404 tested locally. Unsafe submission confirmations eliminated in mocks. Live provider delivery remains unverified. |
| Payment, policies and operational trust | 7/25 | 13/25 | Scheduled payment removed from the browser, approved terms published, Health Check gated. Old live links, merchant setup and account workflows are pending. |
| Responsiveness and accessibility | 13/20 | 16/20 | Corrected measured contrast and keyboard behavior. Browser and automation coverage does not establish full AA conformance. |
| SEO, performance and releases | 10/15 | 13/15 | Canonicals, mode-specific sitemap, smaller assets and manual release gate. GitHub Actions and production domain remain to verify. |
| **Total** | **56/100** | **77/100** | **11 resolved, 10 partially resolved, 1 blocked and 1 deferred.** |

## Audit issue disposition

Statuses refer to the audited issue as a whole. “Resolved” records local evidence for repository work. External readiness remains separately tracked.

| ID | Original severity | Correction and files | Verification and result | Status / remaining dependency |
|---|---|---|---|---|
| DB-01 | P0 | Replaced scheduled checkout with package-specific availability inquiries and removed scheduled URLs from runtime config. Added 50% private invoice policy. `paymentLinks.js`, `PackagePayment.jsx`, `ServicePages.jsx`, `App.jsx`. | Browser found no Stripe CTAs and carried Webinar Pro to the inquiry. Both bundles passed absence check. | **Partially Resolved.** Owner must deactivate legacy Stripe links and verify private deposit and balance invoices. |
| DB-02 | P1 | Generated static route entries, validated path normalization and legacy recovery, replaced the redirecting fallback. `scripts/static-pages.js`, `routes.js`, `routeRecovery.js`, `public/404.html`, `App.jsx`, `main.jsx`. | Both artifacts passed static checks. Chromium served legitimate paths successfully and returned 404 for bad top-level and service paths. | **Partially Resolved.** Verify direct noncanonical URLs and status on actual GitHub Pages after approval. |
| DB-03 | P1 | Replaced opaque Google Apps Script fetches with acknowledged, timeout-bound requests and separate optional signup endpoints. `submitSignup.js`, `submitInquiry.js`, `App.jsx`, `ComingSoon.jsx`, `.env.example`. | Mocked browser tests rejected unacknowledged 2xx, retained input and acknowledged valid retry across all three signups. Unconfigured customer pages show availability status. | **Partially Resolved.** Owner must verify dedicated endpoints, consent, routing, duplicate handling and unsubscribe. |
| DB-04 | P1 | Require HTTP success and explicit positive JSON. Preserve entries and expose retry guidance. Set the approved one-business-day expectation. `submitInquiry.js`, `ServiceInquiry.jsx`, `ContactPage.jsx`. | Mocked valid/rejected JSON, HTTP/network failures and retries passed. Missing configuration and simulated timeout passed. | **Partially Resolved.** Verify the positive JSON contract and owner inbox through an authorized provider test. |
| DB-05 | P1 | Added approved fulfillment timing, website approval and quoting, and private reservation/balance workflow. Checkout remains gated for the Health Check. `ServicePages.jsx`, `PackagePayment.jsx`, `paymentLinks.js`, `CUSTOMER_WORKFLOWS.md`. | Browser checked labels, packages and payment gates. No real payments. | **Partially Resolved.** Final payment/refund terms, test-mode receipt and handoff, billing milestones and Stripe configuration. |
| DB-06 | P1 | Exposed Privacy and Terms in Coming Soon, placed privacy links at collection and removed legacy provider references from customer policy copy. `App.jsx`, `main.jsx`, `ComingSoon.jsx`, `ServiceInquiry.jsx`. | Prelaunch legal routes rendered. Signup consent and provider behavior exercised with mocks. | **Partially Resolved.** Confirm actual processors, retention and notice approval. |
| DB-07 | P1 | Separated planned classes from available coaching/workshops, preserved prices and removed the interest-list enrollment claim. `ServicePages.jsx`, `ServiceDetailHero.jsx`, `ServiceInquiry.jsx`. | Browser verified Academy offerings and the route/inquiry states. | **Resolved.** |
| DB-08 | P2 | Required 7–15 phone digits with common formatting, retained submission feedback during edits and explained email collection. `ServiceInquiry.jsx`, `tests/inquiry.spec.js`. | Mocked browser rejected punctuation-only input and accepted a formatted digit string. | **Resolved.** |
| DB-09 | P2 | Promoted Explore Services and Request Assistance, removed survey from navigation and restored social links. `App.jsx`, `ComingSoon.jsx`. | Browser link and menu checks. Survey, Facebook and Instagram returned HTTP 200 on read-only GET. | **Resolved.** |
| DB-10 | P2 | Added a descriptive overview heading and service-specific card CTAs. Academy has its own overview feature. `ServicePages.jsx`. | Rendered Services and verified its route links. | **Resolved.** |
| DB-11 | P2 | Aligned the Health Check CTA with inquiry, added price/tax and turnaround, clarified the credit. `ServicePages.jsx`, `PackagePayment.jsx`. | Web package prices passed browser tests. Checkout gating passed both artifact checks. | **Resolved.** Separate owner-dependent purchase readiness is DB-05. |
| DB-12 | P1 | Preserved package scope and amounts, labeled USD, explained admin minimum and website quote/approval. `ServicePages.jsx`, `serviceData.js`. | Browser compared the four service catalogs against their canonical data. Existing numeric package prices remained unchanged in the source diff. | **Partially Resolved.** Monthly renewals, unused time, scope changes and invoice terms await decisions. |
| DB-13 | P1 | Removed retired checkout references, added approved scheduling terms and clickable support links. `App.jsx`, `ContactPage.jsx`, `ComingSoon.jsx`. | Legal pages linked and rendered in both modes. Mailto destinations inspected. | **Partially Resolved.** Seller identity, addresses, effective policy dates and actual mailbox delivery require owner confirmation. |
| DB-14 | P1 | Darkened small CTA background, raised input border contrast, increased prelaunch label readability, improved legal/SkinSense links and menu keyboard focus. `ComingSoon.module.css`, `ServiceInquiry.css`, `UXPolish.css`, `App.jsx`. | See the final accessibility results below. | **Resolved** for the specific audited contrast defects. Broader assistive technology coverage is a launch check. |
| DB-15 | P2 | Simplified the home, contact, community and SkinSense text. Repaired key heading word boundaries. `App.jsx`, `ContactPage.jsx`, `ComingSoon.jsx`. | Reviewed rendered headings, buttons and layouts. | **Resolved.** |
| DB-16 | P2 | Defined technical concepts in context, aligned labels and preserved detailed package inclusions. `serviceData.js`, `servicePresentation.js`, `ServicePages.jsx`, `ServiceDetailHero.jsx`. | Rendered all four service pages and tested package pricing and availability. | **Resolved.** Stripe product wording is tracked in DB-23. |
| DB-17 | P1 | Added route-specific canonical and share metadata, a crawlable SkinSense path and mode-aware sitemap and robots configuration. `routes.js`, `index.html`, `scripts/static-pages.js`. | Static checks passed for all ten generated routes in both modes. | **Partially Resolved.** Verify deployed metadata, indexing and domain in hosting/Search Console. |
| DB-18 | P2 | Removed unused runtime shop code and the unreferenced `run` dependency; retained source originals. `App.jsx`, `package.json`, `package-lock.json`. | Bundle presence checks found no Payhip links. Build and dependency advisory check passed. | **Resolved.** |
| DB-19 | P2 | Switched oversized active images to WebP and used the existing SVG favicon. `src/assets/*.webp`, `App.jsx`, `ComingSoon.jsx`, `index.html`. | Compared output sizes and checked decoded images in rendered pages. Artifact footprint was about 1.1 MB vs. about 20 MB. | **Resolved** for the identified oversized assets. No production Core Web Vitals profile. |
| DB-20 | P2 | Added deterministic mock endpoints, expanded browser tests and static artifact assertions, and gated publication behind manual main-branch dispatch. `.github/workflows/deploy.yml`, `playwright.config.js`, `tests/`, `scripts/check-static-pages.js`. | Local checks passed as enumerated below. | **Partially Resolved.** GitHub Actions has yet to run against these changes. |
| DB-21 | P2 | Kept development preview limited by Vite mode gating and documented using restricted previews. `main.jsx`, `COMING_SOON.md`, `LAUNCH_CHECKLIST.md`. | Both production bundles lack the dev storage key. Query/session override had no effect in production. | **Deferred.** Prior public preview access remains a separate owner decision. |
| DB-22 | P3 | Added a branded, readable static 404 with a recovery link and made the full footer year dynamic. `public/404.html`, `App.jsx`. | Static 404 returned HTTP 404, and its Return link pointed to the homepage. Footer rendered. | **Resolved.** |
| DB-23 | P1 | Kept checkout inaccessible from the website and documented provider-side display name, tax presentation and scope mismatches. `paymentLinks.js`, `OWNER_DECISIONS.md`, `LAUNCH_CHECKLIST.md`. | Tested local CTA and bundle gating. Existing Stripe records were not modified. | **Blocked.** Stripe access and owner decisions are required. |

## Verification and limitations

- The workspace flag remains `COMING_SOON_ENABLED = true`. An isolated copy used `false` for production artifact verification. Neither was deployed.
- The normal and isolated full-site builds passed `npm run build` and `node scripts/check-static-pages.js`. Both verified ten generated routes, separate indexing profiles, the fallback and absence of checkout links and dev preview code in the bundles.
- `npm run lint` passed. `npm audit --json` reported zero known vulnerabilities in the resolved dependency tree.
- The Browser Results section below records the last verification run. No test sent data to a production integration, opened a real payment flow for submission, or performed a real payment.
- Existing lockfile changes, historical audit edits, the unrelated leading whitespace in `index.html` and the original pre-launch audit were preserved. Asset originals remain in source.
- Local static HTTP results demonstrate the built directory structure. Actual GitHub Pages responses, DNS, GitHub Actions, screen-reader behavior, provider delivery and Stripe operations require separate verification.

## Browser results

- Playwright passed 15 regression tests. Coverage includes required values, conditional phone, package payload and price, duplicate protection, provider and unexpected JSON responses, error recovery, legacy routes, payment gating, and mobile keyboard focus. An initial locator ambiguity and a reduced-motion focus defect were reproduced, corrected and retested.
- Chromium loaded both loopback-only production artifacts. The five-width sweep (320, 375, 768, 1024, 1440 CSS pixels) rendered 70 route/mode combinations and walked 65 distinct local link targets without missing anchors, overflow or decode failures logged. Unknown top-level and nested paths returned actual HTTP 404. Skip link, menu focus/return and keyboard FAQ interaction passed. Representative mobile and desktop screenshots were inspected.
- axe-core 4.10.3 reported no violations under the scanned WCAG A/AA rules at mobile and desktop widths for tested production routes. A separate mobile scan of all four form screens with fake provider endpoints passed after fixing a SkinSense button contrast issue found only when the form was enabled. The Coming Soon CTA measures 6.30:1 and its control border 3.91:1 against the adjacent panel. This is targeted evidence, not an AA conformance claim.
- Read-only survey and social visits returned HTTP 200. The mail links were inspected, with mailbox receipt left to owner testing. The dependency lock installed in a clean temporary directory using `npm ci --ignore-scripts --no-audit`. No common credential patterns were found in source or emitted files. No public Pages publish, customer-data submission or live payment was performed.
- A disconnected standalone loopback server interrupted one sweep. The final sweep completed with both servers and Chromium managed together. An earlier production sweep exposed low-contrast legal and SkinSense links and a focus regression. The repeated sweeps after corrections passed. No Safari, Firefox, physical-device, screen-reader, GitHub-hosted workflow, live provider, or production payment scenario was exercised.

## Next steps

Approve the outstanding terms and ownership decisions, close the Stripe link and invoice gaps, and verify inquiry delivery. Keep Health Check checkout and marketing forms gated until their specific provider and fulfillment checks pass. Follow [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) for the authorized release and smoke tests.


## Owner-approved policy follow-up

Operational policy decisions for scheduled services, Health Check cancellations, corrections and credits, and refund processing have been approved. The website terms, service booking FAQs and intake now show the approved customer-facing timing, protections and support route. Manual procedures and customer templates are recorded in [Business policies](BUSINESS_POLICIES.md), [Customer workflows](CUSTOMER_WORKFLOWS.md) and [Customer email templates](CUSTOMER_EMAIL_TEMPLATES.md).

- **DB-01, partially resolved.** The owner confirmed the five old scheduled links were deactivated and sandbox invoice testing passed. The site uses availability inquiries and now states the 48-hour balance deadline and short-notice rules. Verify customer-facing Stripe invoice terms before accepting live bookings.
- **DB-05 and DB-13, partially resolved.** The business rules are approved and the existing intake stays accessible. Website Health Check checkout is withheld until the incomplete-order refund restriction is legally reviewed and disclosed before payment. Verify the Stripe handoff and outstanding seller and mailbox details. No change was made in Stripe.
- **DB-11, resolved for website copy.** The site discloses the intake deadline, links to service and refund terms, and offers a direct intake link for existing customers. The wording that would restrict refunds after expiration is in a separate legal-review draft.
- **DB-12 and DB-23 remain open in their prior statuses.** Monthly billing and Stripe display, tax and product configuration remain outside this policy update.

The original readiness score and original issue table reflect that remediation review. The [launch checklist](LAUNCH_CHECKLIST.md) tracks the current gates. Coming Soon stays enabled.
