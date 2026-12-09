# Digital Bloom — Final Pre-Launch Audit

**Audit date:** 2026-12-09
**Candidate reviewed:** `develop` at `52d1c3f`
**Pre-launch snapshot:** **52/100 — NO-GO at the time of this audit.** See the launch execution update at the end for the current release status.

## Critical findings and launch blockers

1. **Public full-site development preview (resolved before release).** The pre-launch audit found Codespaces port 5182 public and the Vite preview query reachable. The port was subsequently confirmed private before the production merge.
2. **Live production is not this candidate.** GitHub Pages is configured for `main` with HTTPS enforced. The live homepage serves older metadata (`Digital Bloom | Technology Education + Solutions`); `/digital-confidence-workbook/`, `/for-beauty-pros/`, `/website-health-check/intake/`, `/sitemap.xml`, and `/robots.txt` returned HTTP 404. The candidate is on `develop`, not the live `main` deployment. Do not treat successful local static generation as production verification.
3. **Payment and policy readiness remains incomplete.** Local code/tests confirm the authorized $49 Health Check link, $14.99 Digital Workbook link, and $24.99 Physical Workbook link, with the configured January 15, 2027 digital release and February 1, 2027 ship-by date. Stripe-side product descriptions, seller/tax/shipping settings, required disclosures, and Health Check post-payment intake instructions have not been verified. Legal review of the Health Check 30-day incomplete-order restriction is deferred. Owner decisions for post-delivery digital refunds and non-defect physical returns remain open. Keep checkout/launch approval blocked until these are resolved and disclosed consistently.
4. **Live form delivery was not exercised in this release.** Signup, inquiry, and intake tests use mocked provider responses. The owner confirms the external form checklist is complete; the shared Formspree endpoint is present in the Pages workflow and release bundle. No real form data was submitted.

## Verified locally

- **Functionality/payments:** The regression suite covers navigation, route recovery, direct route loads and refresh, workbook and Health Check prices/URLs/dates/disclosures, form validation and acknowledged-success/error/retry behavior, and scheduled-service payment gating. Scheduled services continue through availability inquiries and private invoices; no scheduled-service checkout is authorized in the site bundle.
- **Responsive/accessibility:** Browser tests cover the refined pages at mobile through desktop widths, image loading, overflow, and mobile-menu keyboard focus. This is useful targeted evidence, not a complete WCAG AA, screen-reader, cross-browser, or assistive-technology audit.
- **Routes/SEO:** Local production build and static checks verify 13 generated routes, metadata, canonical tags, sitemap, 404, and only the authorized Stripe destinations. The live 404s above show that those candidate artifacts are not deployed.
- **Security/dependencies:** `npm audit --audit-level=high` found zero vulnerabilities. A scan found no common high-risk credential patterns in tracked files; `.env.example` is the only tracked environment file. The Formspree URL is a public endpoint identifier, not a credential. No customer data or real payment was used.
- **Deployment:** The Pages workflow runs checks for `main` pushes/PRs; deployment is gated to manual `workflow_dispatch` on `main`. Pages reports HTTPS enforcement. The production merge's push workflow passed; manual dispatch was denied HTTP 403, so no deployment occurred.

## Test results

| Check | Result |
|---|---|
| `npm run lint` | Passed |
| `npm run build` | Passed |
| `node scripts/check-static-pages.js` | Passed — 13 generated routes, metadata, sitemap, 404 and authorized checkout links |
| `npm test` | Passed — 24/24 Playwright tests; provider interactions mocked |
| `npm audit --audit-level=high` | Passed — 0 vulnerabilities |
| Public-host route checks | Blocker — candidate routes, sitemap and robots returned 404 |
| Public dev preview | Resolved before merge — port 5182 confirmed private |
| Live payment/form submissions | Not performed |

## Prioritized launch checklist

### Repository / release candidate

- [x] Local lint, build, static-route checks and browser regressions pass.
- [ ] After owner authorization, promote the reviewed candidate through the approved `main` workflow; keep Coming Soon enabled until the release is approved.
- [ ] Verify homepage, new routes, sitemap, robots, canonical metadata, and genuine 404 responses on the production domain after deployment.
- [ ] Complete a focused accessibility review (including screen reader and keyboard) on the final production candidate.

### External configuration / owner decisions

- [ ] Restrict or stop the public Codespaces dev preview; verify the full-site preview is no longer publicly reachable.
- [ ] Complete legal review and owner decisions for the Health Check incomplete-order restriction and workbook post-fulfillment refund/return terms.
- [ ] Verify Stripe descriptions, seller/tax/shipping settings, Health Check disclosures and intake instructions through authorized sandbox checks; do not make real payments.
- [ ] Verify the existing Formspree endpoint, response contract, owner notifications, consent/source fields and unsubscribe handling without creating a new integration.
- [ ] Confirm manual workbook fulfillment and delay-notification operations for the stated dates, then confirm final privacy, retention, support-mailbox and legal-seller details.

**Audit scope:** This pre-launch report made no application, pricing or policy changes. Deployment authorization was attempted after the owner approved launch, but the current GitHub token could not dispatch the workflow.

## Launch execution update — 2026-12-09

The owner authorized production and confirmed the external Stripe, form, business-policy and fulfillment checklist is complete. `COMING_SOON_ENABLED` is false on `main` at merge commit `b1f1adbea5884aa4ec45b8fd7b236f7d01be42c7`. The prior production commit for rollback is `2535433389f2c5855df5171b76ee5659f9c1a885`. The Codespaces preview port is private.

`npm run lint`, production-configured `npm run build`, `node scripts/check-static-pages.js` (13 routes), `npm test` (24/24), and `npm audit --audit-level=high` (zero vulnerabilities) passed. All authorized Stripe links returned HTTP 200; no payment or form submission was made. Main push CI run `48345880836` passed its build job.

**Deployment remains blocked.** `gh workflow run deploy.yml --ref main` returned HTTP 403 (`Resource not accessible by integration`); no manual deployment run was created. The live homepage still serves the previous release, and `/digital-confidence-workbook/` currently returns HTTP 404. Obtain Actions workflow-dispatch permission, deploy the approved `main` revision, and complete the live-domain smoke checks before declaring launch complete.
