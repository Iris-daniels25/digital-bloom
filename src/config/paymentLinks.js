export const healthCheckCheckoutUrl = 'https://buy.stripe.com/eVqfZg8rf6Xy8al1mb7AI00'

export const workbookRefundPolicyId = 'digital-confidence-workbook-refund-cancellation-policy'
export const workbookLicenseId = 'digital-confidence-workbook-personal-use-license'
export const workbookPersonalUseLicense = 'Your purchase includes a downloadable PDF copy of the Digital Confidence Workbook licensed for individual, personal use. You may save the workbook to your personal devices and print copies for your own use. Unauthorized sharing, reproduction for others, resale, uploading or commercial distribution is prohibited.'
export const workbookOrganizationLicense = 'Organizations interested in group distribution or classroom use may contact support@thedigitalbloom.co for licensing options.'

export const workbookProducts = [
  {
    id: 'digital-confidence-workbook-digital',
    name: 'Digital Confidence Workbook — Digital Edition',
    edition: 'Digital Edition',
    format: 'Downloadable, printable PDF for individual personal use; delivered by email. No physical product is included.',
    presalePrice: 14.99,
    plannedRetailPrice: 19.99,
    checkoutUrl: 'https://buy.stripe.com/7sYaEW9vj1De76hgh57AI06',
    fulfillmentMethod: 'Email delivery as a downloadable PDF',
    presaleStatus: 'open',
    digitalReleaseDate: '2027-01-15',
    physicalShippingDeadline: null,
    refundTerms: [
      'Cancel before digital delivery for a full refund.',
      'Customers will be notified of fulfillment delays and applicable cancellation and refund options.',
      'Post-delivery digital refund terms are pending owner approval. Applicable consumer rights are not limited.',
    ],
  },
  {
    id: 'digital-confidence-workbook-physical',
    name: 'Digital Confidence Workbook — Physical Edition',
    edition: 'Physical Edition',
    format: 'Printed workbook with practical write-in exercises and reusable safety checklists.',
    presalePrice: 24.99,
    plannedRetailPrice: 34.99,
    checkoutUrl: 'https://buy.stripe.com/28E8wO7nb1DegGR3uj7AI07',
    fulfillmentMethod: 'Physical shipment',
    presaleStatus: 'open',
    digitalReleaseDate: null,
    physicalShippingDeadline: '2027-02-01',
    refundTerms: [
      'Cancel before shipment for a full refund.',
      'Damaged or incorrect orders are eligible for an appropriate replacement or refund.',
      'Customers will be notified of fulfillment delays and applicable cancellation and refund options.',
      'Return terms for other reasons are pending owner approval. Applicable consumer rights are not limited.',
    ],
  },
]

export function isWorkbookPresaleReady(product) {
  const fulfillmentDate = product.edition === 'Digital Edition'
    ? product.digitalReleaseDate
    : product.physicalShippingDeadline
  const parsedDate = typeof fulfillmentDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(fulfillmentDate)
    ? new Date(`${fulfillmentDate}T00:00:00Z`)
    : null
  const validDate = parsedDate !== null
    && !Number.isNaN(parsedDate.getTime())
    && parsedDate.toISOString().slice(0, 10) === fulfillmentDate

  return product.presaleStatus === 'open'
    && Number.isFinite(product.presalePrice)
    && Boolean(product.checkoutUrl)
    && validDate
}

export const scheduledPackages = new Set([
  'Meeting Essentials', 'Webinar Pro', 'Virtual Event Plus',
  'Meeting Partner', 'Webinar Partner', 'Organization Partner',
  'Starter Mod', 'Dedicated Mod', 'Creator Partner',
  'Group workshop', 'Community organization workshop', 'Private coaching',
])
