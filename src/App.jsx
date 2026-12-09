import { healthCheckCreditId, healthCheckCreditTerms, healthCheckRefundPolicyId, healthCheckRefundTerms } from './pages/healthCheckTerms'
import { refundProcedures, scheduledServiceTerms } from './pages/servicePolicies'
import {
  workbookLicenseId,
  workbookOrganizationLicense,
  workbookPersonalUseLicense,
  workbookProducts,
  workbookRefundPolicyId,
} from './config/paymentLinks'
import { useEffect, useRef, useState } from 'react'
import './App.css'
import ServicePages, { AcademyFeature } from './pages/ServicePages'
import ContactPage from './pages/ContactPage'
import HealthCheckFeature from './components/HealthCheckFeature'
import WorkbookFeature from './components/WorkbookFeature'
import lotusImage from './assets/lotusflowerdb.jpeg'
import './LotusPages.css'
import './UXPolish.css'
import './HomeRefinement.css'
import ServiceIcon from './components/ServiceIcon'
import ForBeautyProsPage from './pages/ForBeautyProsPage'
import DigitalConfidenceWorkbookPage from './pages/DigitalConfidenceWorkbookPage'

import skinsenseImage from './assets/skinsense-showcase.webp'
import { signupAvailable, submitSignup } from './components/submitSignup'
import { routes, routePath } from './config/routes'

const SIGNUP_ERROR = 'We couldn’t confirm your signup. Your entries are still here. Try again or email hello@thedigitalbloom.co.'
const legalPath = (pathname) => pathname === '/privacy' || pathname === '/terms' ? pathname.slice(1) : ''

const privacySections = [
  ['Information We Collect', ['Depending on how you interact with Digital Bloom, we may collect information such as:', ['Your name', 'Email address', 'Business type or professional role', 'Information you voluntarily provide through forms, surveys, waitlists, consultations, or booking notes', 'Purchase and order information', 'Information related to services you purchase from Digital Bloom', 'Basic technical information related to your use of the website, such as browser or device information, if analytics tools are used'], 'We only ask for information that is reasonably related to providing our services, resources, communications, and products.']],
  ['How We Use Your Information', ['Digital Bloom may use your information to:', ['Provide products, downloads, consultations, and other services you request', 'Manage the Digital Bloom community email list', 'Manage the SkinSense waitlist', 'Send product updates, educational resources, launch announcements, testing opportunities, and other communications you requested', 'Prepare for consultations and provide personalized follow-up resources', 'Process and manage purchases', 'Improve Digital Bloom products, programs, and website experiences', 'Respond to questions or support requests', 'Protect the security and integrity of our website and services'], 'We do not sell your personal information.']],
  ['Digital Bloom Community', ['If you join the Digital Bloom community, we may use the information you provide to send you educational resources, business technology information, product announcements, workshops, and Digital Bloom updates.', 'You may unsubscribe from marketing emails at any time using the unsubscribe link included in those communications.']],
  ['SkinSense Waitlist', ['The SkinSense waitlist is maintained separately from the general Digital Bloom community list.', 'If you join the SkinSense waitlist, your information may be used to send you:', ['Product development updates', 'Early-access opportunities', 'Product testing invitations', 'Launch announcements', 'SkinSense-related research or feedback opportunities'], 'Joining the SkinSense waitlist does not guarantee early access, testing participation, or future availability of the product.']],
  ['Purchases and Payments', ['Stripe processes payments when a service is payable online.', 'Digital Bloom does not directly collect or store your complete credit or debit card information.', "Payment information is handled by the applicable payment processor or ecommerce platform according to that provider's own privacy practices."]],
  ['Third-Party Services', ['Formspree receives website inquiries when the site form is enabled. The Website Health Check intake also uses Formspree. We use the payment email and reference to match your intake to a payment in Stripe and email your report. The Beauty + AI survey opens Google Forms.', 'Digital Bloom may rely on third-party providers for services including:', ['Ecommerce and payment processing', 'Appointment scheduling', 'Email marketing', 'Website hosting', 'Analytics', 'Forms and surveys'], 'Those providers may process information according to their own privacy policies and terms.']],
  ['Cookies and Analytics', ['Digital Bloom may use cookies or similar technologies if analytics, embedded services, or other website tools are added.', 'These technologies may help us understand website usage, remember preferences, or improve website functionality.', 'If our use of cookies or analytics changes significantly, this Privacy Policy may be updated.']],
  ['Data Retention', ['We may keep personal information for as long as reasonably necessary to provide services, maintain business records, fulfill legal or financial obligations, and support the purposes described in this policy.']],
  ['Your Choices', ['You may:', ['Unsubscribe from marketing emails', 'Ask us to update inaccurate personal information', 'Request information about personal information you have provided to Digital Bloom', 'Request deletion of information where appropriate'], 'Certain transaction or business records may need to be retained for legal, financial, or administrative purposes.']],
  ['Security', ['Digital Bloom takes reasonable steps to protect information entrusted to us. However, no website, online service, or method of electronic storage can guarantee absolute security.']],
  ["Children's Privacy", ["Digital Bloom's business services, professional education, products, and consultations are not intentionally directed toward children.", 'We do not knowingly collect personal information from children through these services.']],
  ['Updates to This Policy', ['Digital Bloom may update this Privacy Policy as our products, services, technology, or legal obligations change.', 'The effective date at the top of this page will indicate when the policy was last updated.']],
  ['Contact', ['Questions about this Privacy Policy or your personal information may be sent to:', 'Digital Bloom', 'Email: support@thedigitalbloom.co']],
]

const termsSections = [
  ['About Digital Bloom', ['Digital Bloom is a technology education and solutions company offering professional website services and practical digital safety education for businesses and individuals.', 'Digital Bloom may offer educational resources, digital products, consultations, technology services, workshops, business tools, and experimental technology products.']],
  ['Educational Information', ['Digital Bloom provides practical technology education and business resources.', 'Information provided through the website, guides, workshops, consultations, and other materials is intended for general educational and informational purposes.', 'Results will vary depending on your business, tools, implementation, decisions, and circumstances.', 'Digital Bloom does not guarantee specific business, financial, marketing, technology, or revenue results.']],
  ['SkinSense', ['SkinSense is an emerging Digital Bloom beauty-technology project.', 'SkinSense content, demonstrations, prototypes, personalized insights, or future product features are intended for educational and informational purposes and should not be treated as medical advice, diagnosis, or treatment.', 'SkinSense is not a substitute for care from a dermatologist, physician, or other qualified healthcare professional.', 'SkinSense features may change during development, testing, and future releases.', 'Participation in a waitlist, test, or early-access program does not guarantee continued access or commercial availability.']],
  ['Digital Products', ['Digital Bloom may sell or provide downloadable resources, worksheets, guides, templates, or other digital materials.', 'Unless otherwise stated, digital products are licensed for your personal or internal business use.', 'You may not reproduce, resell, distribute, sublicense, publish, or commercially redistribute Digital Bloom materials without written permission.']],
  ['Digital Confidence Workbook Personal-Use License', [workbookPersonalUseLicense, workbookOrganizationLicense], workbookLicenseId],
  ['Digital Confidence Workbook Refund & Cancellation Policy', [
    'Digital Edition preorder',
    workbookProducts[0].refundTerms,
    'Physical Edition preorder',
    workbookProducts[1].refundTerms,
    ...refundProcedures,
  ], workbookRefundPolicyId],
  ['Scheduled Services', scheduledServiceTerms],
  ['Website Health Check Refund & Cancellation Policy', healthCheckRefundTerms, healthCheckRefundPolicyId],
  ['Website Health Check Project Credit', healthCheckCreditTerms, healthCheckCreditId],
  ['Services and Consultations', ['Some Digital Bloom services include technology consultations, website services, coaching-style products, or other professional support.', 'The scope of each service will be described on the applicable product page, checkout page, or service agreement.', 'Customers are responsible for providing accurate information and cooperating reasonably so Digital Bloom can provide the purchased service.']],
  ['Purchases and Checkout', ['Digital Bloom uses Stripe for payments where applicable.', "By completing a purchase, you may also be agreeing to the applicable provider's terms and policies.", 'Prices, product availability, and service offerings may change.', 'Shipping charges and applicable taxes for physical workbook orders are shown at checkout.'], 'purchases-and-checkout'],
  ['Refund, Cancellation and Rescheduling Requests', refundProcedures],
  ['One-Page Website and Other Implementation Services', ['Website setup, automation, technology implementation, or similar services may require information, content, approvals, platform access, or other materials from the customer.', 'Project timelines may be affected if required information or approvals are delayed.', 'Additional work outside the originally described scope may require a separate agreement or additional payment.']],
  ['Intellectual Property', ['Digital Bloom branding, website content, written materials, graphics, educational resources, digital products, course materials, and original technology concepts are owned by Digital Bloom or used with permission.', 'You may not copy, reproduce, sell, republish, or commercially exploit Digital Bloom content without permission except where explicitly allowed.']],
  ['Acceptable Use', ['You agree not to:', ['Use the website for unlawful purposes', 'Attempt to interfere with website security or functionality', 'Misrepresent your identity when purchasing or booking services', 'Copy or redistribute protected Digital Bloom materials without permission', 'Attempt to gain unauthorized access to Digital Bloom systems or accounts']]],
  ['Third-Party Platforms and Links', ['Digital Bloom may link to or integrate with services operated by third parties, including Stripe, Formspree, Google Forms, email providers, and social platforms.', 'Digital Bloom is not responsible for the availability, security, policies, or independent actions of third-party services.']],
  ['No Guarantee of Results', ['Technology recommendations and business strategies can have different outcomes depending on many factors outside Digital Bloom\'s control.', 'Digital Bloom does not guarantee increased revenue, customer growth, website traffic, automation savings, search rankings, or other specific outcomes.']],
  ['Availability and Changes', ['Digital Bloom may modify, suspend, discontinue, or update products, services, website features, pricing, educational programs, or experimental technology when reasonably necessary.']],
  ['Limitation of Liability', ['To the extent permitted by law, Digital Bloom is not responsible for indirect, incidental, special, or consequential losses arising from use of the website, educational materials, products, services, recommendations, or third-party platforms.', 'Nothing in these Terms is intended to exclude rights or protections that cannot legally be excluded.']],
  ['Changes to These Terms', ['Digital Bloom may update these Terms as the business, website, products, or services change.', 'The effective date at the top of this page will indicate the latest revision.']],
  ['Contact', ['Questions regarding these Terms may be sent to:', 'Digital Bloom', 'Email: support@thedigitalbloom.co']],
]

const navLinks = [
  { href: '/#top', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/services/senior-digital-safety-academy/', label: 'Senior Digital Safety Academy' },
  { href: '/for-beauty-pros/', label: 'For Beauty Pros' },
]

function SkinSenseWaitlistPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const signupPending = useRef(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (signupPending.current || form.elements.website.value || !signupAvailable('skinsense')) return
    signupPending.current = true
    setSubmitError('')
    setIsSubmitting(true)

    try {
      await submitSignup(form, {
        list: 'skinsense',
        formType: 'skinsense-waitlist',
        source: 'SkinSense Waitlist',
        consentType: 'skinsense-product-updates',
      })
      setIsSubmitted(true)
      form.reset()
    } catch {
      setSubmitError(SIGNUP_ERROR)
    } finally {
      signupPending.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <main id="main-content" className="skinsense-waitlist-page">
      <section className="skinsense-waitlist-hero" aria-labelledby="skinsense-waitlist-title">
        <div className="skinsense-waitlist-copy">
          <h1 id="skinsense-waitlist-title">SkinSense is in development.</h1>
          <p className="skinsense-waitlist-supporting-copy">SkinSense is a skincare technology project in development. It is not available to buy or use.</p>
          <div className="skinsense-waitlist-rule" aria-hidden="true" />
          {signupAvailable('skinsense') && <p className="skinsense-waitlist-intro">Join the waitlist for product updates and possible testing invitations.</p>}

          {isSubmitted ? (
            <div className="skinsense-waitlist-success" role="status">
              <h2>Your SkinSense signup request has been sent.</h2>
              <p>Thank you for your interest in SkinSense.</p>
            </div>
          ) : !signupAvailable('skinsense') ? <p>SkinSense signups are temporarily unavailable. For questions, <a href="mailto:hello@thedigitalbloom.co">email Digital Bloom</a>.</p> : (
            <form className="skinsense-waitlist-form" onSubmit={handleSubmit}>
              <div className="skinsense-waitlist-fields">
                <div>
                  <label htmlFor="skinsense-first-name">First Name</label>
                  <input id="skinsense-first-name" name="firstName" type="text" autoComplete="given-name" required />
                </div>
                <div>
                  <label htmlFor="skinsense-email">Email</label>
                  <input id="skinsense-email" name="email" type="email" autoComplete="email" required />
                </div>
              </div>
              <div>
                <label htmlFor="skinsense-interest">What interests you? <span>(Optional)</span></label>
                <select id="skinsense-interest" name="interest" defaultValue="">
                  <option value="">Select an interest</option>
                  <option>Personalized skincare insights</option>
                  <option>Early access</option>
                  <option>Product testing</option>
                  <option>SkinSense updates</option>
                </select>
              </div>
              <label className="consent-checkbox">
                <input type="checkbox" name="consentGiven" required />
                <span>I agree to receive SkinSense updates, including product news, early-access opportunities, testing invitations, and launch announcements.</span>
              </label>
              <p>Read our <a href="/privacy/">Privacy Policy</a>.</p>
              <input className="honeypot" name="website" type="text" tabIndex="-1" autoComplete="off" aria-hidden="true" />
              {submitError ? <p className="skinsense-waitlist-error" role="alert">{submitError}</p> : null}
              <button className="button button-primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting…' : 'Join the SkinSense Waitlist'} <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
        <div className="skinsense-waitlist-visual">
          <img src={skinsenseImage} alt="Concept illustration for SkinSense" />
        </div>
      </section>
    </main>
  )
}

export function LegalPage({ type, prelaunch }) {
  const isPrivacy = type === 'privacy'
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use'
  const sections = isPrivacy ? privacySections : termsSections

  useEffect(() => {
    if (!isPrivacy && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    }
  }, [isPrivacy])

  return (
    <main id="main-content" className="legal-page">
      <article className="legal-content">
        <header className="legal-header">
          {prelaunch && <a href="/">Return to Digital Bloom</a>}
          <p className="legal-kicker">Digital Bloom</p>
          <h1>{title}</h1>
          <p className="legal-effective-date">Effective date: September 16, 2026</p>
        </header>
        {isPrivacy ? (
          <p>Digital Bloom respects your privacy and aims to be transparent about how information is collected and used when you visit our website, join our community, sign up for the SkinSense waitlist, download resources, purchase products, or book services.</p>
        ) : (
          <>
            <p>These Terms govern your use of the Digital Bloom website, digital resources, products, consultations, programs, and other services.</p>
            <p>By using this website or purchasing a Digital Bloom product or service, you agree to these Terms.</p>
          </>
        )}
        {sections.map(([heading, content, id]) => (
          <section className="legal-section" id={id} key={heading}>
            <h2>{heading}</h2>
            {content.map((item, index) => Array.isArray(item) ? (
              <ul key={`${heading}-list-${index}`}>{item.map((listItem) => <li key={listItem}>{listItem}</li>)}</ul>
            ) : <p key={`${heading}-paragraph-${index}`}>{item.startsWith('Email: ') ? <a href={`mailto:${item.slice(7)}`}>{item.slice(7)}</a> : item}</p>)}
          </section>
        ))}
      </article>
    </main>
  )
}

function Section({ id, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`.trim()} data-animate>
      <div className="section-heading">
        <div>
          <h2>{title}</h2>
          {intro ? <p className="section-intro">{intro}</p> : null}
        </div>
      </div>
      {children}
    </section>
  )
}

function HomePillars() {
  const pillars = [
    {
      icon: 0,
      title: 'Build & Grow',
      description: 'Website design, development, assessments, repairs and maintenance to strengthen your online presence.',
      href: '/services/website-design-development/',
      link: 'Explore Website Services',
    },
    {
      icon: 1,
      title: 'Connect & Support',
      description: 'Reliable behind-the-scenes technical support for virtual meetings, webinars, creators and livestreams.',
      href: '/services/virtual-meeting-webinar-support/',
      link: 'Explore Virtual Support',
      secondaryHref: '/services/creator-streamer-support/',
      secondaryLink: 'Creator & Streamer Support',
    },
    {
      icon: 3,
      title: 'Learn & Protect',
      description: 'Accessible workshops, educational resources and practical digital safety guidance for everyday life.',
      href: '/services/senior-digital-safety-academy/',
      link: 'Explore the Academy',
    },
  ]

  return (
    <section id="what-we-do" className="home-pillars" aria-labelledby="home-pillars-title">
      <header className="home-section-heading">
        <h2 id="home-pillars-title">Digital solutions for everyday needs.</h2>
        <p>Helping you build, connect and grow with technology.</p>
      </header>
      <div className="home-pillar-grid">
        {pillars.map((pillar) => (
          <article className="home-pillar" key={pillar.title}>
            <ServiceIcon index={pillar.icon} />
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
            <a className="text-link" href={pillar.href}>{pillar.link} <span aria-hidden="true">→</span></a>
            {pillar.secondaryHref && <a className="home-pillar-secondary" href={pillar.secondaryHref}>{pillar.secondaryLink} <span aria-hidden="true">→</span></a>}
          </article>
        ))}
      </div>
    </section>
  )
}

function App() {
  const path = routePath(window.location.pathname)
  const contactPath = path === '/contact'
  const servicePath = path === '/services' || path.startsWith('/services/')
  const serviceSlug = path.split('/')[2]
  const found = Object.hasOwn(routes, path)
  const legalPage = legalPath(path)
  const isSkinSenseWaitlist = path === '/skinsense'
  const isBeautyProsPage = path === '/for-beauty-pros'
  const isWorkbookPage = path === '/digital-confidence-workbook'
  const [isScrolled, setIsScrolled] = useState(false)
  const [isCommunitySubmitted, setIsCommunitySubmitted] = useState(false)
  const [isCommunitySubmitting, setIsCommunitySubmitting] = useState(false)
  const communityPending = useRef(false)
  const [communitySubmitError, setCommunitySubmitError] = useState('')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const mobileMenuToggleRef = useRef(null)
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36)
    onScroll()
    document.title = found ? `${routes[path][0]} | Digital Bloom` : 'Page not found | Digital Bloom'
    window.addEventListener('scroll', onScroll, { passive: true })
    const animatedElements = document.querySelectorAll('[data-animate]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    animatedElements.forEach((element) => observer.observe(element))
    if (window.location.hash) requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView())
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [found, path])

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined
    const menu = document.getElementById('mobile-navigation')
    const focusable = () => [mobileMenuToggleRef.current, ...menu.querySelectorAll('a[href]')].filter(Boolean)
    const focusFirstLink = () => menu.querySelector('a')?.focus()
    focusFirstLink()
    const focusFrame = requestAnimationFrame(() => {
      if (document.activeElement === mobileMenuToggleRef.current) focusFirstLink()
    })
    const onKeyDown = (event) => {
      if (event.key === 'Tab') {
        const elements = focusable()
        const first = elements[0]
        const last = elements[elements.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
        mobileMenuToggleRef.current?.focus()
      }
    }
    const previousOverflow = document.body.style.overflow
    const background = Array.from(document.querySelectorAll('main, .site-footer')).map(element => [element, element.inert])
    background.forEach(([element]) => { element.inert = true })
    const desktopQuery = window.matchMedia('(min-width: 1201px)')
    const onDesktop = () => {
      if (!desktopQuery.matches) return
      setIsMobileMenuOpen(false)
      // Hiding the mobile menu can move focus to body before this event runs.
      requestAnimationFrame(() => document.querySelector('.nav-links a[aria-current="page"], .nav-links a[aria-current="location"]')?.focus())
    }
    desktopQuery.addEventListener('change', onDesktop)
    onDesktop()
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    return () => {
      cancelAnimationFrame(focusFrame)
      desktopQuery.removeEventListener('change', onDesktop)
      background.forEach(([element, wasInert]) => { element.inert = wasInert })
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isMobileMenuOpen])

  const homeLink = '/#top'
  const closeMobileMenu = () => setIsMobileMenuOpen(false)
  const navState = (link) => {
    if (link.href === '/services/') return servicePath ? (serviceSlug ? 'location' : 'page') : undefined
    if (link.href === '/skinsense/') return isSkinSenseWaitlist ? 'page' : undefined
    if (link.href === '/#top') return !legalPage && !servicePath && !contactPath && !isSkinSenseWaitlist && !isBeautyProsPage && !isWorkbookPage ? 'page' : undefined
    return path === routePath(link.href) ? 'page' : undefined
  }

  const handleCommunitySubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (communityPending.current || form.elements.website.value || !signupAvailable('community')) return
    communityPending.current = true
    setCommunitySubmitError('')
    setIsCommunitySubmitting(true)
    try {
      await submitSignup(form, {
        list: 'community',
        formType: 'homepage-community-signup',
        source: 'Homepage Community Signup',
        consentType: 'digital-bloom-community-updates',
      })
      setIsCommunitySubmitted(true)
      form.reset()
    } catch {
      setCommunitySubmitError(SIGNUP_ERROR)
    } finally {
      communityPending.current = false
      setIsCommunitySubmitting(false)
    }
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <nav className="nav" aria-label="Primary">
          <a href={homeLink} className="wordmark" aria-label="Digital Bloom home">Digital<span className="bloom-word">Bloom.</span></a>
          <ul className="nav-links">
            {navLinks.map((link) => {
              const href = link.href
              const isActive = navState(link)
              return <li key={link.href}><a className={isActive ? 'is-active' : ''} href={href} aria-current={isActive}>{link.label}</a></li>
            })}
          </ul>
          <a className="button button-primary nav-cta" href="/contact/#inquiry">Request Assistance <span aria-hidden="true">→</span></a>
          <button
            ref={mobileMenuToggleRef}
            className="mobile-menu-toggle"
            type="button"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          >
            <span aria-hidden="true">{isMobileMenuOpen ? '×' : '☰'}</span>
          </button>
        </nav>
        <nav id="mobile-navigation" aria-label="Mobile primary" className={`mobile-menu ${isMobileMenuOpen ? 'is-open' : ''}`} aria-hidden={!isMobileMenuOpen}>
          <ul>
            {navLinks.map((link) => {
              const href = link.href
              const isActive = navState(link)
              return <li key={link.href}><a className={isActive ? 'is-active' : ''} href={href} aria-current={isActive} tabIndex={isMobileMenuOpen ? 0 : -1} onClick={closeMobileMenu}>{link.label}</a></li>
            })}
          </ul>
          <a className="mobile-menu-cta" href="/contact/#inquiry" tabIndex={isMobileMenuOpen ? 0 : -1} onClick={closeMobileMenu}>Request Assistance <span aria-hidden="true">→</span></a>
        </nav>
      </header>

      {!found ? <main id="main-content" className="legal-page"><h1>Page not found</h1><p><a href="/">Return to Digital Bloom</a></p></main> : contactPath ? <ContactPage /> : legalPage ? <LegalPage type={legalPage} /> : servicePath ? <ServicePages slug={serviceSlug} /> : isSkinSenseWaitlist ? <SkinSenseWaitlistPage /> : isBeautyProsPage ? <ForBeautyProsPage /> : isWorkbookPage ? <DigitalConfidenceWorkbookPage /> : <main id="main-content" className="lotus-home">
        <div className="home-introduction" id="digital-support">
          <section id="top" className="hero lotus-hero" data-animate>
            <div className="hero-content">
              <h1><span>Technology made simple.</span><span className="hero-accent">Confidence made possible.</span></h1>
              <p className="hero-copy">Practical digital solutions for individuals, businesses and communities.</p>
              <div className="button-row">
                <a className="button button-primary" href="#what-we-do">Explore Our Services <span aria-hidden="true">↓</span></a>
                <a className="button lotus-button-outline" href="/services/senior-digital-safety-academy/">Explore the Academy <span aria-hidden="true">→</span></a>
              </div>
            </div>
            <img className="home-lotus" src={lotusImage} alt="" width="600" height="600" fetchPriority="high" />
          </section>
        </div>

        <HomePillars />
        <HealthCheckFeature variant="home" />
        <AcademyFeature home />
        <WorkbookFeature />

        <Section id="who-we-help" className="home-audiences" title="Technology for everyone." intro="Different goals. Different challenges. Practical solutions.">
          <div className="home-audience-grid">
            <article><h3>Small Businesses &amp; Entrepreneurs</h3><p>Build and improve your digital presence.</p><a href="/services/website-design-development/">Explore website services <span aria-hidden="true">→</span></a></article>
            <article><h3>Creators &amp; Professionals</h3><p>Focus on your audience while we support the technology.</p><a href="/services/creator-streamer-support/">Explore creator support <span aria-hidden="true">→</span></a></article>
            <article><h3>Individuals &amp; Older Adults</h3><p>Develop safer habits and everyday digital confidence.</p><a href="/services/senior-digital-safety-academy/">Explore the Academy <span aria-hidden="true">→</span></a></article>
            <article><h3>Community Organizations</h3><p>Bring accessible technology education to your community.</p><a href="/services/senior-digital-safety-academy/#inquiry">Request workshop information <span aria-hidden="true">→</span></a></article>
          </div>
        </Section>

        <Section id="our-mission" className="home-mission" title="Technology should empower, not overwhelm.">
          <p>Digital Bloom was created to make technology more accessible, approachable and useful. Whether you're growing a business, connecting with an audience or learning to navigate the digital world safely, we believe everyone deserves the tools, knowledge and support to move forward with confidence.</p>
        </Section>

        <Section id="community" className="community" title="Get Digital Bloom updates" intro="Join the Digital Bloom community for updates, resources, and early access to upcoming programs.">
          <div className="community-inner">
            <div className="community-promise"><span className="promise-mark">✦</span><p>Be the first to know what’s <span className="bloom-word">blooming.</span></p><small>Thoughtful resources and practical ideas, sent occasionally.</small></div>
            {isCommunitySubmitted ? (
              <div className="community-success" role="status">
                <h3>Your signup request has been sent.</h3>
                <p>We’ll keep you updated with thoughtful resources, programs, products, events, and technology updates.</p>
              </div>
            ) : !signupAvailable('community') ? <p>Community signups are temporarily unavailable.</p> : (
              <form id="contact" className="community-form" onSubmit={handleCommunitySubmit}>
                <label htmlFor="name">Name</label><input id="name" name="name" type="text" autoComplete="name" required />
                <label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required />
                <label htmlFor="audience">I’m a...</label><select id="audience" name="audienceType" defaultValue="" required><option value="" disabled>Select one</option><option value="Small Business Owner">Small Business Owner</option><option value="Creator or Professional">Creator or Professional</option><option value="Individual or Older Adult">Individual or Older Adult</option><option value="Community Organization">Community Organization</option><option value="Other">Other</option></select>
                <label className="consent-checkbox">
                  <input type="checkbox" name="consentGiven" required />
                  <span>I agree to receive emails from Digital Bloom about resources, programs, products, events, and technology updates.</span>
                </label>
                <p>Read our <a href="/privacy/">Privacy Policy</a>.</p>
                <input className="honeypot" name="website" type="text" tabIndex="-1" autoComplete="off" aria-hidden="true" />
                {communitySubmitError ? <p className="community-error" role="alert">{communitySubmitError}</p> : null}
                <button className="button button-primary" type="submit" disabled={isCommunitySubmitting}>{isCommunitySubmitting ? 'Submitting…' : 'Sign up for updates'} <span aria-hidden="true">↗</span></button>

              </form>
            )}
          </div>
        </Section>
      </main>}

      <footer className="site-footer">
        <p>Digital Bloom | Practical digital solutions for everyday needs</p>
        <p><a href="/digital-confidence-workbook/">Digital Confidence Workbook</a> · <a href="/for-beauty-pros/">For Beauty Pros</a> · <a href="/services/">Services</a></p>
        <p><a href="mailto:hello@thedigitalbloom.co">hello@thedigitalbloom.co</a> · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> · <a href="https://www.instagram.com/thedigitalbloom.hq/">Instagram</a> · <a href="https://www.facebook.com/profile.php?id=61594999706706">Facebook</a></p>
        <p>© {new Date().getFullYear()} Digital Bloom.</p>
      </footer>
    </>
  )
}

export default App
