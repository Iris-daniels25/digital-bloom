# Final launch checklist

## Completed in the workspace

- [x] Remove scheduled checkout CTAs and Stripe link literals from the browser bundle.
- [x] Centralize the owner-authorized $49 Website Health Check Stripe checkout link; display the approved refund disclosure below each website purchase CTA. The wording has not been represented as attorney-reviewed.
- [x] Implement written quote and private invoice journeys with approved pricing and policies.
- [x] Replace opaque signup requests with verifiable acknowledgment and safe unconfigured states.
- [x] Generate static route pages, canonical metadata, sitemap, robots.txt and a genuine static fallback.
- [x] Preserve Coming Soon and scope publishing to an explicit manual dispatch.
- [x] Add mocked regression coverage and build artifact checks.
- [x] Add the two owner-authorized workbook editions, prices, Stripe destinations, confirmed fulfillment dates, presale disclosures and dedicated refund policy to the full-site preview. The workbook mockup remains unchanged.
- [x] Refine homepage positioning, service pillars, Health Check, Academy, workbook, audience and mission sections.
- [x] Add `/digital-confidence-workbook/` and `/for-beauty-pros/`, route metadata and static output; preserve SkinSense, survey and existing signup paths.
- [x] Verify lint, production build, all 13 generated routes, and the 24-test Playwright suite.
- [x] Capture and visually inspect before/after homepage screenshots and desktop/tablet/mobile screenshots of both new pages in `docs/website-refinement-screenshots/`.

## Before taking bookings or payments

- [ ] Confirm remaining billing, legal and mailbox details in [OWNER_DECISIONS.md](OWNER_DECISIONS.md).
- [x] Owner confirmed deactivation of all five legacy scheduled Stripe links.
- [x] Owner confirmed successful Stripe sandbox invoice testing for scheduled services.
- [ ] Reconcile Stripe display name, taxes, descriptions and terms.
- [ ] Before offering workbook links publicly, verify the existing Stripe descriptions, seller display, tax treatment and separate physical shipping charges. Do not change the authorized links or products.
- [ ] Confirm operations can email the downloadable PDF on January 15, 2027, and ship physical orders by February 1, 2027. Track orders manually and notify customers of delays and applicable cancellation/refund options. No automated fulfillment is configured.
- [ ] Decide whether digital purchases can be refunded after PDF delivery and define physical return terms for undamaged, correctly fulfilled orders. Preserve applicable consumer rights; do not add restrictive terms until approved.
- [x] Implement the dedicated Health Check intake and test it with mocked Formspree responses.
- [x] Record owner-approved refund, correction, credit and scheduled-service policies.
- [ ] In Stripe, add the owner-approved refund disclosure to every pre-payment path, including the direct Payment Link and any Health Check invoice, and verify its policy link. Attorney review is deferred and is not represented as complete.
- [ ] Add `/website-health-check/intake/` to Stripe’s post-payment confirmation instructions and receipts; verify the customer can retrieve the instructions later. Follow the [Stripe intake setup](WEBSITE_HEALTH_CHECK_STRIPE.md) for the manual handoff and sandbox checks. Do not complete a live payment during implementation.
- [ ] Verify the shared Formspree response schema, owner notification and reply address for inquiries and signups. Confirm signup records retain their `formType`, `source`, and `consentType` values, then verify live delivery without creating a new endpoint.
- [ ] Confirm legacy Google consent/data handling, survey status, existing subscribers and unsubscribe behavior.
- [ ] Approve final privacy disclosures and retention practice.

## Release candidate and publishing

- [ ] Rebuild and test the exact candidate with approved configuration. Confirm availability links, packages, production endpoint, provider response and the Health Check checkout destination without completing a real payment.
- [ ] Check direct URL loads with and without trailing slashes, query parameters and fragments on GitHub Pages with the custom domain. Validate status 200 after any canonical redirect and 404 for unknown paths.
- [ ] Verify keyboard, screen reader, zoom/reflow and device/browser support. Check generated metadata, indexing and social sharing. Confirm DNS, HTTPS and custom domain in GitHub Pages.
- [ ] Obtain separate owner authorization to change Coming Soon to false. Rebuild with the same build-time config as the tested candidate.
- [ ] Run CI and manually dispatch the approved main revision. Retain the previous working artifact or revision. Submit the production sitemap only after checking the mode and canonical routes.

## After launch and rollback

- [ ] Open home, service routes, Contact, policy pages, SkinSense, assets and a genuine bad URL on the custom domain. Check mobile navigation, checkout restrictions and approved actions.
- [ ] Check provider availability and monitoring. Run any production submission only with explicit authorization. Restrict or stop the old public development preview once the owner no longer needs it.
- [ ] If a blocking regression appears, disable affected Stripe links in the dashboard, restore the last known-good Coming Soon revision/artifact and manually dispatch it after authorization. Verify the public homepage, privacy page and query override behavior afterwards.

## Homepage refinement release-candidate notes — 2026-12-09

The full-site changes remain behind website-wide Coming Soon mode. Direct route, responsive, checkout-link and signup acknowledgment tests passed locally, but do not represent live provider delivery, a public GitHub Pages test, or a real purchase. The new pages are not launch authorization. See the latest `audit.md` entry and `REMEDIATION_REPORT.md` for the command results, screenshot paths and outstanding owner operations.
