// Keep site checkout closed until legal review and pre-payment disclosure are complete.
const healthCheckCheckoutReady = false
export const healthCheckCheckoutUrl = healthCheckCheckoutReady ? 'https://buy.stripe.com/eVqfZg8rf6Xy8al1mb7AI00' : ''

export const scheduledPackages = new Set([
  'Meeting Essentials', 'Webinar Pro', 'Virtual Event Plus',
  'Meeting Partner', 'Webinar Partner', 'Organization Partner',
  'Starter Mod', 'Dedicated Mod', 'Creator Partner',
  'Group workshop', 'Community organization workshop', 'Private coaching',
])
