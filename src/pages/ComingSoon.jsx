import { useEffect, useRef, useState } from 'react'
import styles from './ComingSoon.module.css'
import instagramImage from '../assets/Instagram_Glyph_Gradient.webp'
import facebookImage from '../assets/Facebook_Logo_Primary.webp'

import { signupAvailable, submitSignup } from '../components/submitSignup'

export default function ComingSoon() {
  const [status, setStatus] = useState('idle')
  const submitting = useRef(false)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Coming Soon | Digital Bloom'
    return () => { document.title = previousTitle }
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (submitting.current || form.elements.website.value || !signupAvailable('community')) return
    submitting.current = true
    setStatus('sending')
    try {
      await submitSignup(form, {
        list: 'community',
        formType: 'coming-soon-signup',
        source: 'Coming Soon Signup',
        consentType: 'digital-bloom-launch-updates',
      })
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  return (
    <div className={styles.root}>
      <a className={styles.skip} href="#coming-soon-main">Skip to content</a>
      <header className={styles.header}>
        <a className={styles.wordmark} href="#coming-soon-main" aria-label="Digital Bloom home">Digital<span>Bloom.</span></a>
      </header>

      <main id="coming-soon-main" className={styles.main}>
        <section className={styles.hero} aria-labelledby="coming-soon-heading">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Practical technology. Thoughtful growth.</p>
            <h1 id="coming-soon-heading">Something new <br />is <span>blooming.</span></h1>
            <p className={styles.intro}>Digital Bloom helps businesses build websites and run online events, supports livestream creators, and teaches practical online safety.</p>
          </div>
        </section>

        <section id="launch-waitlist" className={styles.waitlist} aria-labelledby="waitlist-heading">
          <div className={styles.waitlistCopy}>
            <p className={styles.eyebrow}>Stay in the loop</p>
            <h2 id="waitlist-heading">Get launch updates.</h2>
            <p>Join the Digital Bloom community for launch news, practical resources, and updates on what we’re building.</p>
            <a href="/privacy/">Privacy Policy</a>
          </div>
          <div>
            <div role="status" aria-live="polite">
              {status === 'sent' && <div className={styles.success}><h3>Thank you for growing with us.</h3><p>Your signup request was received.</p></div>}
            </div>
            {!signupAvailable('community') && <p>Launch signups are temporarily unavailable. <a href="mailto:hello@thedigitalbloom.co">Email Digital Bloom</a> for help.</p>}
            {signupAvailable('community') && status !== 'sent' && <form className={styles.form} onSubmit={handleSubmit} aria-busy={status === 'sending'}>
              <div className={styles.fields}>
                <label htmlFor="launch-name">Name<input id="launch-name" name="name" autoComplete="name" required maxLength={120} /></label>
                <label htmlFor="launch-email">Email address<input id="launch-email" name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              </div>
              <label htmlFor="launch-audience">I’m a…<select id="launch-audience" name="audienceType" defaultValue="" required><option value="" disabled>Select one</option><option>Beauty Professional</option><option>Small Business Owner</option><option>Tech Professional</option><option>Other</option></select></label>
              <label className={styles.consent}><input type="checkbox" name="consentGiven" required /><span>I agree to receive emails from Digital Bloom about launch news, resources, programs, products, events, and technology updates.</span></label>
              <input className={styles.honeypot} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {status === 'error' && <p className={styles.error} role="alert">We couldn’t confirm your signup. Your entries are still here. Try again or email <a href="mailto:hello@thedigitalbloom.co">hello@thedigitalbloom.co</a>.</p>}
              <button className={styles.primary} type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Join the Waitlist'} <span aria-hidden="true">↗</span></button>
            </form>}
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Digital Bloom. <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> · <a href="mailto:hello@thedigitalbloom.co">Email us</a></span>
        <div className={styles.socials}>
          <a href="https://www.instagram.com/thedigitalbloom.hq/" target="_blank" rel="noopener noreferrer" aria-label="Digital Bloom on Instagram"><img src={instagramImage} alt="" /><span className={styles.srOnly}> (opens in a new tab)</span></a>
          <a href="https://www.facebook.com/profile.php?id=61594999706706" target="_blank" rel="noopener noreferrer" aria-label="Digital Bloom on Facebook"><img src={facebookImage} alt="" /><span className={styles.srOnly}> (opens in a new tab)</span></a>
        </div>
      </footer>
    </div>
  )
}
