import { useEffect, useRef, useState } from 'react'
import lotusImage from '../assets/lotusflowerdb.jpeg'
import { submitInquiry } from '../components/submitInquiry'
import { healthCheckCreditTerms, healthCheckIntakeDisclosure, healthCheckRefundPolicyHref } from './healthCheckTerms'
import '../components/ServiceInquiry.css'
import './ContactPage.css'
import './HealthCheckIntake.css'

const fields = [
  { name: 'name', label: 'Customer name', maxLength: 120, autoComplete: 'name' },
  { name: 'email', label: 'Email used for payment', type: 'email', maxLength: 254, autoComplete: 'email' },
  { name: 'paymentReference', label: 'Stripe invoice number or payment reference', maxLength: 160, hint: 'Copy the number or reference from your Stripe receipt or invoice. Leave out any card details.' },
  { name: 'businessName', label: 'Business name', maxLength: 200, autoComplete: 'organization' },
  { name: 'websiteUrl', label: 'Website URL', type: 'url', maxLength: 1200, autoComplete: 'url', hint: 'Use the full public address, such as https://example.com.' },
  { name: 'concerns', label: 'Areas of concern', maxLength: 1500, rows: 4, hint: 'Tell us what you’d like us to check first, such as broken links, mobile usability, or a contact form.' },
  { name: 'requestedPages', label: 'Up to five requested pages', maxLength: 2000, rows: 5, optional: true, hint: 'Enter one public URL or site path per line, such as /contact. You can leave this blank if you have no preference.' },
  { name: 'details', label: 'Additional details', maxLength: 1500, rows: 4, optional: true },
]

function publicWebsiteUrl(value) {
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
  } catch {
    return false
  }
}

export default function HealthCheckIntake() {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const pending = useRef(false)
  const confirmation = useRef(null)

  useEffect(() => {
    document.title = 'Website Health Check Intake | Digital Bloom'
  }, [])

  useEffect(() => {
    if (status === 'received') confirmation.current?.focus()
  }, [status])

  async function submit(event) {
    event.preventDefault()
    if (pending.current || status === 'received') return
    const form = event.currentTarget
    const data = new FormData(form)
    if (data.get('_gotcha')) return
    for (const { name } of fields) data.set(name, data.get(name).trim())
    const nextErrors = {}
    for (const { name, label, optional, maxLength } of fields) {
      if (!optional && !data.get(name)) nextErrors[name] = `Enter ${label.toLowerCase()}.`
      else if (data.get(name).length > maxLength) nextErrors[name] = `Use ${maxLength} characters or fewer.`
    }
    if (!nextErrors.email && !form.elements.email.validity.valid) nextErrors.email = 'Enter a valid email address.'
    const reference = data.get('paymentReference').replace(/^#\s*/, '')
    data.set('paymentReference', reference)
    if (!nextErrors.paymentReference && (!/^[A-Za-z0-9][A-Za-z0-9 _-]*$/.test(reference) || /^\d{13,19}$/.test(reference.replace(/[ -]/g, '')))) {
      nextErrors.paymentReference = 'Enter the Stripe reference or invoice number from your receipt, without card details.'
    }
    const website = data.get('websiteUrl')
    if (website && !publicWebsiteUrl(website)) nextErrors.websiteUrl = 'Enter a full website URL starting with https:// or http://, without login information.'
    const pages = data.get('requestedPages').split(/\r?\n/).map(page => page.trim()).filter(Boolean)
    if (pages.length > 5) nextErrors.requestedPages = 'Enter no more than five pages, one per line.'
    else if (pages.some(page => !publicWebsiteUrl(page) && !/^\/(?![/\\])\S*$/.test(page))) {
      nextErrors.requestedPages = 'Enter full public URLs or site paths that start with a single slash.'
    }
    if (!data.has('authorized')) nextErrors.authorized = 'Confirm that you own the website or have permission from its owner.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0]
      requestAnimationFrame(() => form.elements[first]?.focus())
      return
    }

    data.set('requestedPages', pages.join('\n'))
    data.set('formType', 'website-health-check-intake')
    data.set('_subject', 'Website Health Check intake — verify payment in Stripe')
    pending.current = true
    setStatus('sending')
    try {
      await submitInquiry(data)
      setStatus('received')
    } catch {
      setStatus('error')
    } finally {
      pending.current = false
    }
  }

  function errorProps(name, hint) {
    return {
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': [hint && `intake-${name}-hint`, errors[name] && `intake-${name}-error`].filter(Boolean).join(' ') || undefined,
    }
  }

  function errorMessage(name) {
    return errors[name] && <span className="inquiry-error" id={`intake-${name}-error`}>{errors[name]}</span>
  }

  return (
    <main className="contact-page health-intake" id="main-content">
      <div className="contact-container">
        <a className="intake-home" href="/">
          <img src="/digital-bloom-social.png" alt="The Digital Bloom home" width="1200" height="630" />
        </a>
        <header className="contact-hero">
          <p className="contact-eyebrow">AFTER PURCHASE</p>
          <h1>Website Health Check intake</h1>
          <p>Send us the details for your $49 USD assessment. We’ll email your report to the address you used for payment within 2–3 business days after we verify your payment in Stripe and receive all required information.</p>
          <img className="contact-lotus" src={lotusImage} alt="" width="600" height="600" />
        </header>
        <div className="contact-layout">
          <section className="shared-inquiry" aria-labelledby="intake-heading">
            <h2 id="intake-heading">Your website and payment reference</h2>
            <p>{healthCheckIntakeDisclosure} If you have trouble submitting, <a href="mailto:support@thedigitalbloom.co">email support</a>. <a href={healthCheckRefundPolicyHref}>Refund &amp; Cancellation Policy</a>.</p>
            <p id="intake-privacy">We use these details to match your purchase in Stripe and prepare and email your report. Formspree receives this form. Never send passwords, login credentials, card numbers, or security codes. Read our <a href="/privacy/">Privacy Policy</a>.</p>
            <div role="status" aria-live="polite">
              {status === 'sending' && <p>Sending your Website Health Check details…</p>}
              {status === 'received' && (
                <div className="inquiry-draft" tabIndex={-1} ref={confirmation}>
                  <h3>We received your intake.</h3>
                  <p>We’ll verify payment separately in Stripe. You’ll receive your report by email within 2–3 business days once payment is verified and we have all required information.</p>
                </div>
              )}
            </div>
            {status !== 'received' && (
              <form className="inquiry-form" method="post" noValidate onSubmit={submit} aria-busy={status === 'sending'} aria-describedby="intake-privacy">
                <p className="inquiry-full inquiry-required-note">All fields are required unless marked optional.</p>
                {Object.keys(errors).length > 0 && <p className="inquiry-full inquiry-error-summary" role="alert">Check the highlighted fields. Your intake has not been sent.</p>}
                {status === 'error' && <p className="inquiry-full inquiry-error-summary" role="alert">We couldn’t confirm receipt. Your entries are still here. Try again or <a href="mailto:hello@thedigitalbloom.co">email Digital Bloom</a> for help.</p>}
                <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
                {fields.map(({ name, label, optional, hint, rows, ...attributes }) => (
                  <div className={rows || name === 'websiteUrl' ? 'inquiry-full' : undefined} key={name}>
                    <label htmlFor={`intake-${name}`}>{label}{optional ? ' (optional)' : ''}</label>
                    {hint && <p className="intake-field-hint" id={`intake-${name}-hint`}>{hint}</p>}
                    {rows
                      ? <textarea id={`intake-${name}`} name={name} rows={rows} required={!optional} readOnly={status === 'sending'} {...attributes} {...errorProps(name, hint)} />
                      : <input id={`intake-${name}`} name={name} required={!optional} readOnly={status === 'sending'} {...attributes} {...errorProps(name, hint)} />}
                    {errorMessage(name)}
                  </div>
                ))}
                <div className="inquiry-full">
                  <label className="intake-authorization">
                    <input type="checkbox" name="authorized" value="yes" required disabled={status === 'sending'} {...errorProps('authorized')} />
                    <span>I own this website or have the owner’s permission to request this assessment.</span>
                  </label>
                  {errorMessage('authorized')}
                </div>
                <button type="submit" className="button button-primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send intake details'}</button>
              </form>
            )}
          </section>
          <aside className="contact-connect" aria-labelledby="intake-scope">
            <h2 id="intake-scope">What the assessment covers</h2>
            <p>We review up to five existing pages for broken links, contact form issues, mobile usability, basic search visibility and performance, and opportunities to improve design and navigation. You receive a written report with recommendations. The assessment excludes repairs and implementation.</p>
            <p>The price is $49 USD before applicable taxes. The payment reference helps us find your purchase. We confirm payment in Stripe before beginning work.</p>
            <h2>Website project credit</h2>
            <p>The full $49 fee can go toward a qualifying website project.</p>
            <ul>{healthCheckCreditTerms.map(term => <li key={term}>{term}</li>)}</ul>
            <p>We apply the credit once to the final project price.</p>
            <p>Need help with your order? <a href="mailto:hello@thedigitalbloom.co">Email Digital Bloom</a>.</p>
          </aside>
        </div>
      </div>
    </main>
  )
}
