import workbookImage from '../assets/Digital Confidence Workbook Mockup.png'
import {
  isWorkbookPresaleReady,
  workbookLicenseId,
  workbookProducts,
  workbookRefundPolicyId,
} from '../config/paymentLinks'
import './WorkbookFeature.css'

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
  const formatDescription = digital
    ? 'Downloadable, printable PDF · Licensed for personal use'
    : 'Printed workbook · Practical write-in exercises'

  return (
    <article className="workbook-product-card" aria-labelledby={`${product.id}-title`}>
      <p className="workbook-product-eyebrow">{product.edition}</p>
      <h3 id={`${product.id}-title`}>{product.edition}</h3>
      <p className="workbook-product-price">
        <strong>{formatPrice(product.presalePrice)}</strong>
        <span>Presale price</span>
      </p>
      <p className="workbook-product-format">{formatDescription}</p>
      <p className="workbook-fulfillment">
        {digital
          ? <>Delivered by email on {formatDate(fulfillmentDate)}</>
          : <>Ships by {formatDate(fulfillmentDate)} · Shipping charged separately</>}
      </p>
      {ready ? (
        <a
          className="button button-primary workbook-purchase-button"
          href={product.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Preorder ${digital ? 'Digital' : 'Physical'} — ${formatPrice(product.presalePrice)} (opens Stripe checkout in a new tab)`}
        >
          Preorder {digital ? 'Digital' : 'Physical'} — {formatPrice(product.presalePrice)}
          <span aria-hidden="true"> ↗</span>
        </a>
      ) : (
        <button className="button button-primary workbook-purchase-button" type="button" disabled>
          Presale dates pending
        </button>
      )}
      <p className="workbook-purchase-note">
        Pay today. Full refund available before {digital ? 'digital delivery' : 'shipment'}.
      </p>
    </article>
  )
}

export default function WorkbookFeature({ variant = 'home' }) {
  const academyPage = variant === 'academy'
  const productPage = variant === 'product-page'
  const headingId = `workbook-title-${variant}`

  return (
    <section
      id={productPage ? 'workbook-presale-options' : 'digital-confidence-workbook'}
      className={`workbook-feature workbook-feature-${variant}`}
      aria-labelledby={headingId}
    >
      <div className="workbook-visual">
        <img
          src={workbookImage}
          alt="Three-dimensional mockup of the Digital Confidence Workbook, showing its original cover artwork"
          width="1122"
          height="1402"
          loading={productPage ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
      <div className="workbook-copy">
        <p className="service-eyebrow">Senior Digital Safety Academy</p>
        <p className="workbook-status">Presale Now Open</p>
        <h2 id={headingId}>Digital Confidence Workbook</h2>
        <p>A practical guide to staying safe, smart and confident online.</p>
        <ul className="workbook-topic-list">
          <li>Smartphone safety and privacy</li>
          <li>Scam prevention and passwords</li>
          <li>AI awareness and practical exercises</li>
        </ul>
        {academyPage && <p className="workbook-academy-context">Use it alongside the Stay Safe on Your Smartphone workshop, then revisit the guidance and exercises at home.</p>}
        {!productPage && (
          <a className="workbook-learn-more" href="/digital-confidence-workbook/">
            Learn More About the Workbook <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
      <div className="workbook-purchase-options" aria-label="Workbook presale editions">
        {workbookProducts.map((product) => <WorkbookProductCard key={product.id} product={product} />)}
      </div>
      <p className="workbook-shared-disclosure">
        <a href={`/terms/#${workbookRefundPolicyId}`}>Preorder and Refund Policy</a>
        <span aria-hidden="true"> · </span>
        <a href={`/terms/#${workbookLicenseId}`}>Digital Personal-Use License</a>
        <span aria-hidden="true"> · </span>
        <a href="/terms/#purchases-and-checkout">Shipping and tax information</a>
      </p>
    </section>
  )
}
