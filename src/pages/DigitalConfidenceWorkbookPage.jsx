import WorkbookFeature from '../components/WorkbookFeature'
import { workbookLicenseId, workbookOrganizationLicense, workbookPersonalUseLicense, workbookRefundPolicyId } from '../config/paymentLinks'
import './ProductPages.css'

const workbookTopics = [
  'Smartphone safety and online privacy',
  'Recognizing scams and suspicious messages, including AI awareness',
  'Passwords and protecting online accounts',
  'Practical exercises for building safer everyday habits',
]

export default function DigitalConfidenceWorkbookPage() {
  return (
    <main id="main-content" className="specialty-page workbook-product-page">
      <div className="specialty-container">
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true"> / </span><a href="/services/senior-digital-safety-academy/">Senior Digital Safety Academy</a><span aria-hidden="true"> / </span><span>Digital Confidence Workbook</span>
        </nav>
        <header className="specialty-hero workbook-product-hero">
          <div>
            <p className="service-eyebrow">Senior Digital Safety Academy · Presale Now Open</p>
            <h1>Digital Confidence Workbook</h1>
            <p className="service-lead">A practical guide to staying safe, smart and confident online.</p>
            <p>Designed for older adults and anyone who wants clear, approachable guidance for everyday digital life.</p>
          </div>
        </header>

        <WorkbookFeature variant="product-page" />

        <section className="specialty-content-section workbook-benefits" aria-labelledby="workbook-benefits-title">
          <h2 id="workbook-benefits-title">A practical resource to learn at your own pace.</h2>
          <p>The workbook offers accessible guidance and exercises to help readers build confidence, practice safer habits and revisit key steps when needed.</p>
          <ul>{workbookTopics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
        </section>

        <section className="workbook-faq-section" aria-labelledby="workbook-faq-title">
          <h2 id="workbook-faq-title">Workbook questions</h2>
          <details className="service-faq">
            <summary>What is included in the Digital Edition?</summary>
            <p>A downloadable, printable PDF licensed for individual personal use. Digital release and email delivery are scheduled for January 15, 2027.</p>
          </details>
          <details className="service-faq">
            <summary>What is included in the Physical Edition?</summary>
            <p>A printed workbook with practical write-in exercises. It is scheduled to ship by February 1, 2027. Shipping charges and applicable taxes are separate; the date is a shipping deadline, not a guaranteed arrival date.</p>
          </details>
          <details className="service-faq">
            <summary>How do cancellations and refunds work?</summary>
            <p>A full refund is available before digital delivery or physical shipment. Damaged or incorrect physical orders are eligible for an appropriate replacement or refund. Customers will be notified of fulfillment delays and applicable cancellation and refund options. Applicable consumer rights are not limited.</p>
            <p>Read the <a href={`/terms/#${workbookRefundPolicyId}`}>Preorder and Refund Policy</a> for full details, or contact <a href="mailto:support@thedigitalbloom.co">support@thedigitalbloom.co</a>.</p>
          </details>
          <details className="service-faq">
            <summary>Can I use the workbook with a group or organization?</summary>
            <p>The included license is for individual personal use. Organizations interested in group distribution or classroom use can <a href={`mailto:support@thedigitalbloom.co?subject=${encodeURIComponent('Digital Confidence Workbook licensing')}`}>contact Digital Bloom about licensing options</a>.</p>
          </details>
        </section>

        <section className="specialty-content-section workbook-license-section" aria-labelledby="workbook-license-title">
          <h2 id="workbook-license-title">Digital personal-use license</h2>
          <p>{workbookPersonalUseLicense}</p>
          <a className="text-link" href={`/terms/#${workbookLicenseId}`}>Read the complete license in our Terms <span aria-hidden="true">→</span></a>
        </section>

        <section className="specialty-content-section workbook-organization-section" aria-labelledby="workbook-organization-title">
          <h2 id="workbook-organization-title">Purchasing for a group or organization?</h2>
          <p>{workbookOrganizationLicense}</p>
          <a className="button button-primary" href={`mailto:support@thedigitalbloom.co?subject=${encodeURIComponent('Digital Confidence Workbook licensing')}`}>Ask about organizational licensing <span aria-hidden="true">→</span></a>
        </section>
        <p className="specialty-contact">Questions about an order? <a href="mailto:support@thedigitalbloom.co">Contact customer support</a>.</p>
      </div>
    </main>
  )
}
