import './routeRecovery'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App, { LegalPage } from './App.jsx'
import ComingSoon from './pages/ComingSoon.jsx'
import HealthCheckIntake from './pages/HealthCheckIntake.jsx'
import { healthCheckIntakePath, routePath, routes } from './config/routes.js'
import { COMING_SOON_ENABLED } from './config/siteMode.js'

// Local development only: preview the full site without changing the launch flag.
if (
  import.meta.env.DEV &&
  new URLSearchParams(window.location.search).get('preview') === 'full'
) {
  sessionStorage.setItem('digital-bloom-full-preview', 'true')
}
if (
  import.meta.env.DEV &&
  new URLSearchParams(window.location.search).get('preview') === 'reset'
) {
  sessionStorage.removeItem('digital-bloom-full-preview')
}
const localFullPreview =
  import.meta.env.DEV &&
  sessionStorage.getItem('digital-bloom-full-preview') === 'true'

const path = routePath(window.location.pathname)
const legal = path === '/privacy' || path === '/terms'
const showComingSoon = COMING_SOON_ENABLED && !localFullPreview
const page = path === healthCheckIntakePath ? <HealthCheckIntake /> : !showComingSoon ? <App /> : legal ? <LegalPage type={path.slice(1)} prelaunch /> : Object.hasOwn(routes, path) ? <ComingSoon /> : (
  <main className="legal-page"><h1>Page not found</h1><p><a href="/">Return to Digital Bloom</a></p></main>
)

createRoot(document.getElementById('root')).render(<StrictMode>{page}</StrictMode>)
