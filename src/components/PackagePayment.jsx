import { healthCheckCheckoutUrl } from '../config/paymentLinks'
import { useId } from 'react'
import { healthCheckIntakeDisclosure, healthCheckRefundPolicyHref } from '../pages/healthCheckTerms'
import './PackagePayment.css'

export function HealthCheckPurchase() {
  const disclosureId = useId()
  if (!healthCheckCheckoutUrl) return null

  return (
    <div className="health-check-purchase">
      <a className="button button-primary package-pay-now" href={healthCheckCheckoutUrl} aria-describedby={disclosureId}>
        Pay $49 USD
      </a>
      <p className="health-check-purchase-disclosure" id={disclosureId}>
        {healthCheckIntakeDisclosure} View our <a href={healthCheckRefundPolicyHref}>Refund &amp; Cancellation Policy</a>.
      </p>
    </div>
  )
}

export default function PackagePayment({ name }) {
  if (name !== 'Website Health Check') return null

  return (
    <div className="package-payment">
      {healthCheckCheckoutUrl ? (
        <HealthCheckPurchase />
      ) : (
        <p className="package-checkout-note">Online checkout is not open yet. Ask us about the Website Health Check below.</p>
      )}
    </div>
  )
}
