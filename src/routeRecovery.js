import { routes, routePath } from './config/routes.js'

const url = new URL(window.location.href)
const legacyRoute = url.pathname === '/' && url.searchParams.get('route')
let destination = url
if (legacyRoute) {
  try {
    const recovered = new URL(legacyRoute, url.origin)
    if (recovered.origin === url.origin && Object.hasOwn(routes, routePath(recovered.pathname))) {
      for (const [key, value] of url.searchParams) {
        if (key !== 'route' && !recovered.searchParams.has(key)) recovered.searchParams.set(key, value)
      }
      if (!recovered.hash) recovered.hash = url.hash
      destination = recovered
    }
  } catch {
    // Ignore malformed legacy bookmarks.
  }
}
if (destination.pathname === '/' && destination.hash === '#shop') {
  destination.pathname = '/services/'
  destination.hash = ''
}
if (destination.pathname === '/' && destination.hash === '#skinsense-waitlist') {
  destination.pathname = '/skinsense/'
  destination.hash = ''
}
if (destination.pathname === '/' && destination.hash === '#beauty') {
  destination.pathname = '/for-beauty-pros/'
}
if (destination.href !== window.location.href) window.history.replaceState({}, '', destination)
