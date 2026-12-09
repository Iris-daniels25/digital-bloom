import { healthCheckCreditTerms, healthCheckRefundPolicyHref } from '../pages/healthCheckTerms'
import { healthCheckIntakePath } from '../config/routes'
import { HealthCheckPurchase } from './PackagePayment'
import { inquiryHref } from '../pages/serviceData'
import './HealthCheckFeature.css'

const assessmentItems = [
  'Review of up to five existing website pages',
  'Broken link and contact form checks',
  'Mobile usability review',
  'Basic SEO and performance review',
  'Design and navigation recommendations',
  'Personalized written findings report',
]

export default function HealthCheckFeature({ variant = 'standard' }) {
  return (
    <section
      id="website-health-check"
      className={`health-check-feature health-check-feature-${variant}`}
      aria-labelledby="health-check-feature-title"
    >
      <div className="health-check-feature-copy">
        <p className="service-eyebrow">Featured service · Website Health Check</p>
        <h2 id="health-check-feature-title">Is your website working for you?</h2>
        <p className="health-check-feature-intro">
          Get a professional assessment of your website and practical ways to improve its functionality, appearance, and customer experience.
        </p>
        <p className="health-check-feature-price"><strong>$49</strong><span>USD · one-time assessment</span></p>
        <HealthCheckPurchase label="Purchase Website Health Check — $49" />
        <p className="health-check-question-link">
          Have a question? <a href={`${inquiryHref('website-design-development', 'Website Health Check')}#inquiry`}>Ask before purchasing</a>.
        </p>
        <p className="health-check-checkout-detail">Repairs and implementation are not included. Related repairs, redesign, development, and maintenance are available separately, with no obligation to purchase them.</p>
        <p className="health-check-intake-link">Already purchased? <a href={`${healthCheckIntakePath}/`}>Complete the Website Health Check intake</a>.</p>
      </div>
      <div className="health-check-feature-details" id="health-check-assessment-details">
        <h3>Clear findings, practical next steps</h3>
        <ul className="health-check-deliverables">
          {assessmentItems.map((item) => <li key={item}>{item}</li>)}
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
          <p><a href={healthCheckRefundPolicyHref}>Read the Refund &amp; Cancellation Policy</a>.</p>
        </details>
        <a className="text-link health-check-details-link" href="/services/website-design-development/#website-health-check">
          View Assessment Details <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}
