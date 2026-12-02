# Final launch checklist

## Completed in the workspace

- [x] Remove scheduled checkout CTAs and Stripe link literals from the browser bundle.
- [x] Record the owner-provided Stripe link and keep site checkout withheld pending legal review and pre-payment disclosure.
- [x] Implement written quote and private invoice journeys with approved pricing and policies.
- [x] Replace opaque signup requests with verifiable acknowledgment and safe unconfigured states.
- [x] Generate static route pages, canonical metadata, sitemap, robots.txt and a genuine static fallback.
- [x] Preserve Coming Soon and scope publishing to an explicit manual dispatch.
- [x] Add mocked regression coverage and build artifact checks.

## Before taking bookings or payments

- [ ] Confirm remaining billing, legal and mailbox details in [OWNER_DECISIONS.md](OWNER_DECISIONS.md).
- [x] Owner confirmed deactivation of all five legacy scheduled Stripe links.
- [x] Owner confirmed successful Stripe sandbox invoice testing for scheduled services.
- [ ] Reconcile Stripe display name, taxes, descriptions and terms.
- [x] Implement the dedicated Health Check intake and test it with mocked Formspree responses.
- [x] Record owner-approved refund, correction, credit and scheduled-service policies.
- [ ] Obtain legal review of the [incomplete-order refund restriction](CANCELLATION_REFUND_DRAFTS.md). Verify the exact disclosure immediately below both purchase buttons, the full refund policy anchor, and Stripe direct checkout and invoice before-payment paths. Verify that the intake, confirmation and reminder templates repeat the same terms. Review the existing externally active Stripe link with the owner.
- [ ] Use the [Stripe intake setup](WEBSITE_HEALTH_CHECK_STRIPE.md) to verify Health Check payment, receipt, post-payment instructions, intake handoff and refund policy before publishing the full site.
- [ ] Verify the Formspree inquiry response schema, owner notification and reply address. Configure and verify optional marketing endpoints or leave them disabled.
- [ ] Confirm legacy Google consent/data handling, survey status, existing subscribers and unsubscribe behavior.
- [ ] Approve final privacy disclosures and retention practice.

## Release candidate and publishing

- [ ] Rebuild and test the exact candidate with approved configuration. Confirm availability links, packages, production endpoint, provider response and test-mode Stripe handoff.
- [ ] Check direct URL loads with and without trailing slashes, query parameters and fragments on GitHub Pages with the custom domain. Validate status 200 after any canonical redirect and 404 for unknown paths.
- [ ] Verify keyboard, screen reader, zoom/reflow and device/browser support. Check generated metadata, indexing and social sharing. Confirm DNS, HTTPS and custom domain in GitHub Pages.
- [ ] Obtain separate owner authorization to change Coming Soon to false. Rebuild with the same build-time config as the tested candidate.
- [ ] Run CI and manually dispatch the approved main revision. Retain the previous working artifact or revision. Submit the production sitemap only after checking the mode and canonical routes.

## After launch and rollback

- [ ] Open home, service routes, Contact, policy pages, SkinSense, assets and a genuine bad URL on the custom domain. Check mobile navigation, checkout restrictions and approved actions.
- [ ] Check provider availability and monitoring. Run any production submission only with explicit authorization. Restrict or stop the old public development preview once the owner no longer needs it.
- [ ] If a blocking regression appears, disable affected Stripe links in the dashboard, restore the last known-good Coming Soon revision/artifact and manually dispatch it after authorization. Verify the public homepage, privacy page and query override behavior afterwards.
