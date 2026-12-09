# Business policies

## Approved for implementation

| Service | Policy |
|---|---|
| General inquiries | Respond within one business day. An inquiry is not a confirmed booking. |
| Scheduled services | Confirm availability and scope before requesting payment. Issue a private invoice after approval. A 50% non-refundable reservation deposit is required, subject to applicable law and terms disclosed before payment. The balance is due 48 hours before service, and bookings within 48 hours require full payment upfront. Preserve current package prices. |
| Website design and development | Start with a project inquiry. Consult and agree scope. Give the customer a written quote that states deliverables, price, revisions and timeline. Invoice after scope approval. A universal payment schedule has not been approved. |
| Website Health Check | $49 USD before applicable taxes. Delivery by email within 2–3 business days after payment is verified in Stripe and all required information, including the website URL, has been received. A submitted reference does not establish payment. The service covers an assessment and recommendations for up to five existing pages, with a written findings report. Repairs and implementation are separate. Customers pay upfront through Stripe, then complete the intake. Site checkout is withheld pending legal review and pre-payment disclosure. |
| Website Health Check credit | Credit the full $49 against an eligible website repair, redesign or build costing at least $199 when booked within 30 days of receipt of the report. One credit per customer or project. No cash value and no combining with other offers. Domains, hosting, subscriptions and third-party fees are excluded. Apply the credit once to the final project price. |
| Academy | Workshops are available by inquiry. Courses without dates or enrollment are labeled Coming Soon. The website uses inquiries for future course questions. |
| Digital Confidence Workbook — Digital Edition | $14.99 USD presale; planned future retail price $19.99 USD. Downloadable, printable PDF for individual personal use, delivered by email on January 15, 2027. No physical product is included. Digital preorders may be canceled for a full refund before delivery. Post-delivery refund terms require an owner decision. |
| Digital Confidence Workbook — Physical Edition | $24.99 USD presale; planned future retail price $34.99 USD. Printed workbook with write-in exercises and reusable safety checklists. Ships by February 1, 2027; this is a shipping deadline, not a guaranteed delivery date. Shipping charges and applicable taxes are separate. Physical preorders may be canceled for a full refund before shipment. Damaged or incorrect orders are eligible for an appropriate replacement or refund. Return terms for other reasons require an owner decision. |
| SkinSense and survey | SkinSense is in development. Signup requires a verified data path. The Beauty + AI survey stays within the beauty section. |

The source of existing package prices and inclusions is `src/pages/serviceData.js`. Specific commercial terms still awaiting decisions are listed in [OWNER_DECISIONS.md](OWNER_DECISIONS.md). The recommendations there are proposed operating choices.

## Digital Confidence Workbook presales

- The owner-authorized Stripe checkout links and edition details are centralized in `src/config/paymentLinks.js`. Payment is collected at checkout. Do not alter the external Stripe products or create additional payment links.
- The Digital Edition releases January 15, 2027 as a downloadable PDF delivered by email. Fulfillment is manual unless an email delivery integration is separately verified. The license is individual personal use only; organizations need a separate license.
- The Physical Edition ships by February 1, 2027. This is a shipping deadline, not a guaranteed delivery date. Shipping charges and applicable taxes are separate.
- Notify customers of fulfillment delays and explain applicable cancellation and refund options. Preserve consumer rights. Submit requests to support@thedigitalbloom.co; acknowledge within one business day and initiate approved refunds within five business days, or sooner as required by law, using the existing refund process.
- Owner decisions remain open for digital refund requests after delivery and physical returns for reasons other than damage or an incorrect order. Do not add a restrictive term before those decisions are approved.

## Website Health Check refunds and correction period

- Customers have 30 calendar days from purchase to submit all required information. A cancellation requested before both work begins and the deadline is eligible for a full refund.
- At the deadline, manually close an incomplete order without an automatic refund. Payment generally becomes non-refundable subject to applicable law. Do not apply the restriction when Digital Bloom caused the problem, including a broken or inaccessible intake route or other business-caused delay. Consider extenuating circumstances individually and honor all legally required refunds. **This restriction is owner-approved but requires legal review before publication or enforcement.** Until cleared and disclosed before payment, hold closure and refund decisions involving the restriction for individual review.
- State the deadline and the legally cleared restriction before accepting payment. Include the deadline in confirmation and manual reminders on days 7, 14 and 23. Day 30 is the manual closure review. See the manual process in [Customer workflows](CUSTOMER_WORKFLOWS.md).
- Customers have 14 calendar days after report delivery to request corrections. Correct factual errors and missing agreed deliverables at no charge. Provide an appropriate partial or full refund if an issue cannot reasonably be corrected. Quote additional work separately. The period does not limit consumer rights.
- Full refunds invalidate unused credits. Partial refunds reduce unused credit to the net assessment fee retained, capped at $49. Expired orders without a completed assessment earn no credit. Previously applied credits require manual review.

## Scheduled-service cancellations and rescheduling

- One complimentary reschedule is available with at least 48 hours’ notice, subject to availability. Late rescheduling may be treated as cancellation. A 15-minute grace period applies where appropriate.
- Unpaid reservations may be canceled following written notification. The 50% reservation deposit may be retained for customer cancellations and no-shows, subject to applicable law. Refund remaining payments for unperformed services, accounting for separately agreed and completed preparation without duplicate charges. Full upfront payment does not make the entire payment non-refundable.
- If Digital Bloom cancels an entirely undelivered service, the customer chooses a full refund or complimentary rescheduling. Review extenuating circumstances and platform outages individually.

## General refund procedures

Receive requests in writing at **support@thedigitalbloom.co**. Acknowledge them within one business day. Initiate approved refunds within five business days, or sooner as required by law, through Stripe to the original payment method. Do not charge separate refund-processing fees. Keep written records of all refund, cancellation and rescheduling decisions. No automation is authorized.
