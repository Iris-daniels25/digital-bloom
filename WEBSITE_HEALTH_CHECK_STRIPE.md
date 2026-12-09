# Stripe setup for Website Health Check intake

The intake route is `https://thedigitalbloom.co/website-health-check/intake/`. It can be opened directly in either site mode once an approved build is deployed. It is excluded from the sitemap and requests no indexing. The URL does not identify a payment or customer.

## Manual Stripe setup and verification

The owner authorized use of the existing direct Website Health Check Payment Link. The website purchase buttons now open that link and show the approved refund disclosure before checkout. Attorney review is deferred and has not been represented as complete. No Stripe settings have been changed and no live payment has been made.

1. Confirm the existing one-time Website Health Check product is **$49 USD before applicable taxes**. Verify the displayed seller name, tax treatment, support email, and owner-approved cancellation/refund terms before offering the Stripe payment path.
2. In the Health Check Payment Link’s **After payment** settings, include the intake URL in the confirmation instructions. If using a redirect, configure it to send customers to the intake URL; also include that same link in the receipt or purchase follow-up so customers can return later. Use a plain URL without email, payment reference, Checkout Session ID, or other query data. Verify the instructions and support address. [Stripe Payment Links post-payment setup](https://docs.stripe.com/payment-links/post-payment)
3. For a privately issued Health Check invoice, include the same link and instructions in the invoice memo or footer and the paid follow-up. Tell customers where to find the invoice or receipt reference. Keep the instructions specific to this product so scheduled-service invoice templates do not point here. [Stripe invoice memo and footer](https://docs.stripe.com/api/invoices/object)
4. Configure Stripe notifications to reach the person verifying payments. Confirm the existing Formspree inbox receives the intake subject **Website Health Check intake — verify payment in Stripe** and receives the payment email, reference, authorization, website, and page list. The website uses the same configured endpoint as inquiries, with a separate `formType` and subject. No Stripe keys, webhooks, or new backend are needed for this manual workflow.
5. Run a Health Check-specific sandbox walkthrough after the intake URL is reachable in an approved environment. Use synthetic details. Check the receipt/confirmation instructions, the intake link, a submitted intake, both owner notifications, and the report email reply path. Also check that an unpaid, pending, or mismatched reference does not start work. Do not complete a live payment. The completed scheduled-service sandbox invoice test is a separate workflow.
6. Confirm every Stripe pre-payment route displays the exact approved disclosure below before accepting payment, including the direct Payment Link and any Health Check invoice. Verify the policy link and customer view on desktop, mobile, and enabled express-payment paths. Do not describe the wording as attorney-reviewed; attorney review is deferred.

## Pre-payment disclosure in Stripe

Use the following owner-approved disclosure for this product wherever payment can start, including customers who open the Stripe link directly:

> Required website information must be submitted within 30 calendar days of purchase. Incomplete orders will be closed and become non-refundable, subject to applicable law. [View our Refund & Cancellation Policy](https://thedigitalbloom.co/terms/#website-health-check-refund-cancellation-policy).

1. In Stripe’s Checkout and Payment Links settings, configure the refund/legal policy and support information. Set the published Terms URL in Public details. In a sandbox copy of the Health Check link, require acceptance of those terms before completing payment. [Stripe Payment Links policy and terms settings](https://docs.stripe.com/payment-links/customize)
2. Add the product-specific wording to the visible checkout information. Use the Health Check product description if the Payment Link editor does not expose a product-specific text field near payment. Open the link directly and verify the deadline and restriction are visible before payment on desktop, mobile, and any enabled express-payment path. If an entry path omits them, do not use that Stripe path until it displays the disclosure.
3. Use the same notice in the Health Check invoice memo or footer, linking to the full policy. Preview the customer invoice and hosted payment page before sending or offering payment. For both sales paths, verify the policy link goes to the correct section and that the full policy explains the business-caused exceptions and consumer rights. The website link is already authorized; this checklist concerns external Stripe configuration and verification.

## Reusable invoice and post-payment confirmation wording

Use the notice above in the invoice before payment. After payment, include the following instructions in the confirmation and paid invoice follow-up:

> Complete your Website Health Check intake at https://thedigitalbloom.co/website-health-check/intake/. Use the email you paid with and the invoice or payment reference from Stripe. Required website information must be submitted within 30 calendar days of purchase. Incomplete orders will be closed and become non-refundable, subject to applicable law. [View our Refund & Cancellation Policy](https://thedigitalbloom.co/terms/#website-health-check-refund-cancellation-policy). We’ll email your assessment within 2–3 business days after we verify payment and receive all required information. Please do not send passwords or card details.

## Verify and fulfill each order

- In Stripe, locate the invoice or payment using the supplied reference or payment email. Confirm the purchased service, email, USD amount and applicable taxes, and a successful payment in the correct environment. A submitted reference or return from checkout only helps locate the record. [Stripe Dashboard search](https://docs.stripe.com/dashboard/search)
- If payment is missing, pending, refunded, or mismatched, hold the assessment and contact the customer for clarification without asking for secrets or a new payment until status is clear.
- Match repeat submissions to the verified transaction and follow up for missing information. Record when both payment and intake were complete. Email the assessment within 2–3 business days from that point. Apply the $49 credit once on an eligible project.
- The browser prevents repeat clicks while sending and removes the form after acknowledgment. The owner should reconcile submissions repeated across devices, reloads, or ambiguous network failures against the same Stripe transaction.

Use the [manual customer email templates](CUSTOMER_EMAIL_TEMPLATES.md) for deadline reminders. The owner has deferred attorney review; do not describe the wording as legally reviewed.
