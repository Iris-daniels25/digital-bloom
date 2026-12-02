import { healthCheckCheckoutUrl } from '../config/paymentLinks'

export const healthCheckCreditTerms = [
  'Applies to website repairs, redesigns, and development projects priced at $199 or more.',
  'Customer must book within 30 days of receiving the audit report.',
  'One credit per customer or website project.',
  'The credit has no cash value and cannot be combined with other promotions.',
  'A full refund invalidates unused credit. A partial refund reduces unused credit to the net assessment fee retained, up to $49. Expired orders without a completed assessment do not earn credit. We review previously applied credits individually.',
  'Excludes domains, hosting, subscriptions, and third-party fees.',
]

export const healthCheckIntakeDeadline = 'Required website information must be submitted within 30 calendar days of purchase.'
export const healthCheckExpirationDisclosure = 'Incomplete orders will be closed and become non-refundable, subject to applicable law.'
export const healthCheckRefundPolicyId = 'website-health-check-refund-cancellation-policy'
export const healthCheckRefundPolicyHref = `/terms/#${healthCheckRefundPolicyId}`

// Release the restriction together with checkout only after legal clearance.
export const healthCheckIntakeDisclosure = healthCheckCheckoutUrl
  ? `${healthCheckIntakeDeadline} ${healthCheckExpirationDisclosure}`
  : healthCheckIntakeDeadline

export const healthCheckRefundTerms = [
  healthCheckIntakeDisclosure,
  ...(healthCheckCheckoutUrl ? ['The refund restriction does not apply when Digital Bloom is responsible for the assessment not being completed, including a broken intake form, inaccessible submission methods, or other business-caused delays.'] : []),
  'If you request cancellation before work begins and before the submission deadline, you are eligible for a full refund.',
  'Contact us if you cannot complete the intake, if there is a problem with the form, or if you need us to review extenuating circumstances. We honor refunds required by applicable law.',
  'Request corrections within 14 calendar days after report delivery. We correct factual errors and missing agreed deliverables at no charge. If an issue cannot reasonably be corrected, we provide an appropriate partial or full refund. We may quote separately for requests outside the original scope. This correction period does not limit your consumer rights.',
]
