import { serviceCatalog } from '../pages/serviceData.js'

export const siteOrigin = 'https://thedigitalbloom.co'
export const comingSoonMetadata = ['Coming Soon', 'Digital Bloom offers professional website services and practical digital safety education for businesses and individuals.']

export const healthCheckIntakePath = '/website-health-check/intake'

export const routes = {
  [healthCheckIntakePath]: ['Website Health Check Intake', 'Send the website details Digital Bloom needs to complete your Website Health Check.'],
  '/': ['Professional Website Services & Digital Safety Education', 'Professional website services and practical digital safety education to help businesses and individuals navigate technology with confidence.'],
  '/digital-confidence-workbook': ['Digital Confidence Workbook', 'Explore the Digital Confidence Workbook, its practical digital safety topics, presale editions, fulfillment dates, and purchase terms.'],
  '/for-beauty-pros': ['For Beauty Pros', 'Explore Digital Bloom website services, technology support, and technology and AI education for beauty professionals.'],
  '/services': ['Services', 'Explore Digital Bloom website assessments, design and development, virtual event support, creator services, and digital safety education.'],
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
