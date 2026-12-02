import ServiceInquiry from '../components/ServiceInquiry'
import lotusImage from '../assets/lotusflowerdb.jpeg'
import './ContactPage.css'

export default function ContactPage() {
  return (
    <main id="main-content" className="contact-page">
      <div className="contact-container">
        <nav className="contact-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true"> / </span><span>Contact</span></nav>
        <header className="contact-hero">
          <p className="contact-eyebrow">CONTACT DIGITAL BLOOM</p>
          <h1>Tell us what you need help with.</h1>
          <p>Ask about a service, describe your project, or tell us what you need help with. We respond within one business day.</p>
          <img className="contact-lotus" src={lotusImage} alt="" width="600" height="600" />
        </header>
        <div className="contact-layout">
          <ServiceInquiry />
          <aside className="contact-connect" aria-labelledby="contact-connect-title">
            <h2 id="contact-connect-title">Email Digital Bloom</h2>
            <p>Use this email for service questions or help with an existing order or booking.</p>
            <a className="contact-email" href="mailto:hello@thedigitalbloom.co">hello@thedigitalbloom.co <span aria-hidden="true">↗</span></a>
            <div className="contact-community">
              <h3>Stay in the loop.</h3>
              <p>Looking for news and resources? Join the community through our separate signup form.</p>
              <a href="/#community">Join the Community <span aria-hidden="true">→</span></a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
