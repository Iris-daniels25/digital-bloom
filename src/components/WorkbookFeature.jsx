import workbookImage from '../assets/Digital Confidence Workbook Mockup.png'
import {
  isWorkbookPresaleReady,
  workbookLicenseId,
  workbookOrganizationLicense,
  workbookPersonalUseLicense,
  workbookProducts,
  workbookRefundPolicyId,
} from '../config/paymentLinks'
import './WorkbookFeature.css'

const workbookTopics = [
  'Smartphone safety and privacy',
  'Recognizing scams and suspicious messages, including AI-generated scams',
  'Passwords, account security, and everyday safety habits',
  'Step-by-step exercises and reusable safety checklists',
]

const supportEmail = 'support@thedigitalbloom.co'

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
}

function formatDate(date) {
  if (!date) return 'To be confirmed'
  const parsedDate = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) return 'To be confirmed'
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function WorkbookProductCard({ product }) {
  const digital = product.edition === 'Digital Edition'
  const fulfillmentDate = digital ? product.digitalReleaseDate : product.physicalShippingDeadline
  const ready = isWorkbookPresaleReady(product)

  return (
    <article className="workbook-product-card" aria-labelledby={`${product.id}-title`}>
      <p className="workbook-product-eyebrow">{product.edition}</p>
      <h3 id={`${product.id}-title`}>{product.name}</h3>
      <p className="workbook-product-price">
        <strong>{formatPrice(product.presalePrice)} USD</strong>
        <span>Presale price</span>
      </p>
      <p className="workbook-planned-price">
        Planned future retail price: {formatPrice(product.plannedRetailPrice)} USD (not a previous selling price)
      </p>
      <p>{product.format}</p>
      {digital ? (
        <p><strong>Release date:</strong> {formatDate(fulfillmentDate)}. The PDF will be delivered by email; delivery is not automated.</p>
      ) : (
        <>
          <p><strong>Ships by {formatDate(fulfillmentDate)}.</strong> This is the shipping deadline, not a guaranteed delivery date.</p>
          <p>Shipping charges and applicable taxes are separate.</p>
        </>
      )}
      {digital ? (
        <div className="workbook-license">
          <p>{workbookPersonalUseLicense}</p>
          <p>{workbookOrganizationLicense}</p>
          <a href={`/terms/#${workbookLicenseId}`}>View the personal-use license in our Terms</a>
        </div>
      ) : null}
      {ready ? (
        <a
          className="button button-primary workbook-purchase-button"
          href={product.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Preorder ${product.edition} — ${formatPrice(product.presalePrice)} USD (opens Stripe checkout in a new tab)`}
        >
          Preorder {product.edition} — {formatPrice(product.presalePrice)}
          <span aria-hidden="true"> →</span>
        </a>
      ) : (
        <button className="button button-primary workbook-purchase-button" type="button" disabled>
          Presale dates pending
        </button>
      )}
      <div className="workbook-presale-disclosure">
        <p><strong>This is a preorder.</strong> Payment is collected at checkout. {digital
          ? `Digital release and email delivery: ${formatDate(fulfillmentDate)}. PDF email delivery is manual, not automated.`
          : `Shipping deadline: ${formatDate(fulfillmentDate)}; this is not a guaranteed delivery date. Shipping charges and applicable taxes are separate.`}</p>
        {product.refundTerms.map((term) => <p key={`disclosure-${term}`}>{term}</p>)}
        <p>
          Read our <a href={`/terms/#${workbookRefundPolicyId}`}>Refund &amp; Cancellation Policy</a>.
          {' '}Questions or requests: <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
          {' '}Checkout opens Stripe in a new tab.
        </p>
      </div>
    </article>
  )
}

export default function WorkbookFeature({ variant = 'home' }) {
  const academyPage = variant === 'academy'
  return (
    <section id="digital-confidence-workbook" className={`workbook-feature workbook-feature-${variant}`} aria-labelledby={`workbook-title-${variant}`}>
      <div className="workbook-visual">
        <img
          src={workbookImage}
          alt="Three-dimensional mockup of the Digital Confidence Workbook, showing its original cover artwork"
          width="1122"
          height="1402"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="workbook-copy">
        <p className="service-eyebrow">Senior Digital Safety Academy</p>
        <p className="workbook-status">Presale Now Open</p>
        <h2 id={`workbook-title-${variant}`}>Digital Confidence Workbook</h2>
        <h3>Build digital confidence, one step at a time.</h3>
        <p>
          {academyPage
            ? 'A practical companion to our smartphone safety workshops, with clear guidance older adults can revisit and practice at home.'
            : 'A practical, beginner-friendly workbook to help older adults navigate smartphones, online accounts, and today’s digital world safely and confidently.'}
        </p>
        <ul>
          {workbookTopics.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
        <p className="workbook-framework">Practice the STOP. VERIFY. PROTECT. framework, one manageable step at a time.</p>
        {academyPage ? (
          <p className="workbook-academy-context">Use it alongside the Stay Safe on Your Smartphone workshop, then revisit the step-by-step guidance and exercises at home.</p>
        ) : (
          <a className="workbook-academy-link" href="/services/senior-digital-safety-academy/">
            Explore the Senior Digital Safety Academy <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
      <div className="workbook-purchase-options" aria-label="Workbook presale editions">
        {workbookProducts.map((product) => <WorkbookProductCard key={product.id} product={product} />)}
      </div>
    </section>
  )
}
