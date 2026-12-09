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

At the time of this refinement, the full-site changes were behind website-wide Coming Soon mode. Direct route, responsive, checkout-link and signup acknowledgment tests passed locally, but did not represent live provider delivery, a public GitHub Pages test, or a real purchase. The production launch state and current deployment blocker are recorded below and in the latest `audit.md` entry.

## Production launch checkpoint — 2026-12-09

- **Owner confirmation:** The owner authorized production and confirmed the external Stripe, form, business-policy and fulfillment checklist is complete. No live payment or form submission was performed in this release.
- **Rollback point:** Production before this release was `2535433389f2c5855df5171b76ee5659f9c1a885`.
- **Release candidate:** `main` is at merge commit `b1f1adbea5884aa4ec45b8fd7b236f7d01be42c7`; `COMING_SOON_ENABLED` is false. The Codespaces preview port was confirmed private.
- **Verified:** Lint, production-configured build, all 13 static routes, metadata/sitemap/404 checks, 24/24 Playwright tests, zero dependency vulnerabilities, and all three authorized Stripe URLs returned HTTP 200 without starting a payment. Production form configuration is present in the Pages workflow and built bundle.
- **CI:** Main push workflow run `48345880836` completed successfully. Its push event only ran the build job; it did not deploy.
- **Blocked:** Manual `workflow_dispatch` for `deploy.yml` was denied with HTTP 403 by the current GitHub token. No deployment run was created. Production therefore remains on the prior release; the workbook route still returns 404.
- [ ] Obtain an authorized GitHub Actions workflow-dispatch permission and run the `main` deployment workflow.
- [ ] After deployment, verify the live homepage, every route and refresh, checkout links, policy links, workbook image, HTTPS, sitemap, robots, canonical metadata, and true 404 responses. Confirm the full homepage is live and no development preview code is in the production bundle.
