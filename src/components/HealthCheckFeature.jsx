import { healthCheckCreditId, healthCheckCreditTerms, healthCheckRefundPolicyHref } from '../pages/healthCheckTerms'
import { healthCheckIntakePath } from '../config/routes'
import { HealthCheckPurchase } from './PackagePayment'
import { inquiryHref } from '../pages/serviceData'
import './HealthCheckFeature.css'

const assessmentItems = [
  'Review of up to five website pages',
  'Mobile usability and functionality',
  'Basic SEO and performance',
  'Personalized findings and recommendations',
]

export default function HealthCheckFeature({ variant = 'standard' }) {
  return (
    <section
      id="website-health-check"
      className={`health-check-feature health-check-feature-${variant}`}
      aria-labelledby="health-check-feature-title"
    >
      <div className="health-check-feature-copy">
        <p className="service-eyebrow">Featured service</p>
        <h2 id="health-check-feature-title">Is your website working for you?</h2>
        <p className="health-check-feature-intro">
          Discover what's working, what's not, and how to improve your website with a professional assessment.
        </p>
        <p className="health-check-feature-price"><strong>$49</strong><span>USD · one-time assessment</span></p>
        <HealthCheckPurchase label="Purchase Website Health Check — $49" />
        {variant === 'home' ? (
          <a className="button health-check-secondary-link" href="/services/website-design-development/#website-health-check">View Assessment Details <span aria-hidden="true">→</span></a>
        ) : (
          <>
            <p className="health-check-question-link">
              Have a question? <a href={`${inquiryHref('website-design-development', 'Website Health Check')}#inquiry`}>Ask before purchasing</a>.
            </p>
            <p className="health-check-checkout-detail">This is an assessment only; repairs and implementation are not included. Related services are available separately, with no obligation to purchase them.</p>
          </>
        )}
        <p className="health-check-intake-link">Already purchased? <a href={`${healthCheckIntakePath}/`}>Complete the Website Health Check intake</a>.</p>
      </div>
      {variant === 'home' ? (
        <div className="health-check-feature-details health-check-feature-summary">
          <ul className="health-check-deliverables">
            {assessmentItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="health-check-turnaround">Delivered within 2–3 business days after payment verification and complete intake.</p>
          <p className="health-check-credit">Your $49 could go toward your next website project.</p>
          <p className="health-check-credit-qualifier">Qualifying projects of $199 or more. <a href={`/terms/#${healthCheckCreditId}`}>Eligibility terms apply.</a></p>
        </div>
      ) : (
        <div className="health-check-feature-details" id="health-check-assessment-details">
          <h3>Clear findings, practical next steps</h3>
          <ul className="health-check-deliverables">
            {assessmentItems.map((item) => <li key={item}>{item}</li>)}
            <li>Broken link and contact form checks</li>
            <li>Design and navigation recommendations</li>
          </ul>
          <p className="health-check-turnaround">
            Delivery within 2–3 business days after payment verification and receipt of all required information.
          </p>
          <p className="health-check-credit">
            Book a qualifying website project priced at $199 or more within 30 days of receiving your report and your $49 assessment fee can be credited toward it.
          </p>
          <details className="health-check-credit-terms">
            <summary>View project credit terms</summary>
            <ul>{healthCheckCreditTerms.map((term) => <li key={term}>{term}</li>)}</ul>
            <p><a href={`/terms/#${healthCheckCreditId}`}>Read full project credit requirements</a>.</p>
            <p><a href={healthCheckRefundPolicyHref}>Read the Refund &amp; Cancellation Policy</a>.</p>
          </details>
          <a className="text-link health-check-details-link" href="/services/website-design-development/#website-health-check">
            View Assessment Details <span aria-hidden="true">→</span>
          </a>
        </div>
      )}
    </section>
  )
}
