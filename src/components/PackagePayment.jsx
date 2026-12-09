import { healthCheckCheckoutUrl } from '../config/paymentLinks'
import { useId } from 'react'
import { healthCheckRefundPolicyHref } from '../pages/healthCheckTerms'
import './PackagePayment.css'

export function HealthCheckRefundDisclosure({ id, className = '' }) {
  const generatedId = useId()
  return (
    <p className={`health-check-purchase-disclosure ${className}`.trim()} id={id || generatedId}>
      Required website information must be submitted within 30 calendar days of purchase. Incomplete orders will be closed and become non-refundable, subject to applicable law. View our <a href={healthCheckRefundPolicyHref}>Refund &amp; Cancellation Policy</a>.
    </p>
  )
}

export function HealthCheckPurchase({ label = 'Purchase Website Health Check — $49' }) {
  const disclosureId = useId()

  return (
    <div className="health-check-purchase">
      <a
        className="button button-primary package-pay-now"
        href={healthCheckCheckoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} (opens external Stripe checkout in a new tab)`}
        aria-describedby={disclosureId}
      >
        {label} <span aria-hidden="true">↗</span>
      </a>
      <HealthCheckRefundDisclosure id={disclosureId} />
      <p className="health-check-checkout-note">Stripe checkout opens in a new tab.</p>
    </div>
  )
}

export default function PackagePayment({ name }) {
  if (name !== 'Website Health Check') return null

  return (
    <div className="package-payment">
      <HealthCheckPurchase label="Purchase — $49" />
    </div>
  )
}
