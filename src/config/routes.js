import { serviceCatalog } from '../pages/serviceData.js'

export const siteOrigin = 'https://thedigitalbloom.co'
export const comingSoonMetadata = ['Coming Soon', 'Digital Bloom helps businesses build websites and run online events, supports livestream creators, and teaches practical online safety.']

export const healthCheckIntakePath = '/website-health-check/intake'

export const routes = {
  [healthCheckIntakePath]: ['Website Health Check Intake', 'Send the website details Digital Bloom needs to complete your Website Health Check.'],
  '/': ['Websites, Online Events & Digital Support', comingSoonMetadata[1]],
  '/services': ['Services', 'Compare website design, webinar support, livestream moderation, and digital safety workshops.'],
  '/contact': ['Request Assistance', 'Tell Digital Bloom what you need help with. We respond within one business day.'],
  '/privacy': ['Privacy Policy', 'Read how Digital Bloom handles information from forms, signups, and purchases.'],
  '/terms': ['Terms of Use', 'Read Digital Bloom’s website and service terms.'],
  '/skinsense': ['SkinSense', 'Learn about SkinSense, a skincare technology project currently in development.'],
  ...Object.fromEntries(serviceCatalog.map(service => [`/services/${service.slug}`, [service.title, service.intro]])),
}

export function routePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/'
}

export function pageMetadata(path, comingSoon) {
  const hidden = comingSoon && !['/privacy', '/terms', healthCheckIntakePath].includes(path)
  const [name, description] = hidden ? comingSoonMetadata : routes[path]
  return { title: `${name} | Digital Bloom`, description, canonical: siteOrigin + (hidden ? '/' : path === '/' ? '/' : `${path}/`), index: path !== healthCheckIntakePath && (!hidden || path === '/') }
}
