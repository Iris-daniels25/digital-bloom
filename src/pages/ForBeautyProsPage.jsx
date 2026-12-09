import beautyConsultationImage from '../assets/Pink Lotus Beauty Studio Consultation.webp'
import skinsenseImage from '../assets/skinsense-showcase.webp'
import { signupAvailable } from '../components/submitSignup'
import { inquiryHref } from './serviceData'
import './ProductPages.css'

const beautyAiSurveyUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSe-Ii6gK3j3HmTPQMGPJdulPqDzzRxz7J7ktVuAgMYfuFDmBQ/viewform?usp=header'

export default function ForBeautyProsPage() {
  return (
    <main id="main-content" className="specialty-page beauty-pros-page">
      <div className="specialty-container">
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true"> / </span><span>For Beauty Pros</span>
        </nav>
        <header className="specialty-hero" id="beauty">
          <div>
            <p className="service-eyebrow">Digital Bloom for beauty professionals</p>
            <h1>Technology support for the way you work.</h1>
            <p className="service-lead">Practical website services, technology support and education for beauty professionals building their businesses.</p>
            <div className="specialty-actions">
              <a className="button button-primary" href={inquiryHref('website-design-development') + '#inquiry'}>Request Assistance <span aria-hidden="true">→</span></a>
              <a className="button specialty-outline" href={beautyAiSurveyUrl} target="_blank" rel="noopener noreferrer">Share your perspective <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="beauty-pros-image-frame">
            <img src={beautyConsultationImage} alt="Beauty professional consulting with a seated client beside a laptop in a pink lotus-themed studio" width="1672" height="941" fetchPriority="high" />
          </div>
        </header>

        <section className="specialty-content-section" aria-labelledby="beauty-services-title">
          <h2 id="beauty-services-title">Build a stronger digital presence.</h2>
          <p>Get help with website design, development, assessments, repairs and maintenance to support your beauty business online.</p>
          <a className="text-link" href="/services/website-design-development/">Explore Website Services <span aria-hidden="true">→</span></a>
        </section>

        <section className="specialty-content-section" aria-labelledby="beauty-education-title">
          <h2 id="beauty-education-title">Technology and AI education.</h2>
          <p>Digital Bloom is shaping practical technology and AI education for beauty professionals. Share what would be useful through the Beauty + AI Survey.</p>
          <a className="text-link" href={beautyAiSurveyUrl} target="_blank" rel="noopener noreferrer">Take the Beauty + AI Survey <span aria-hidden="true">↗</span></a>
        </section>

        <section className="specialty-skinsense" aria-labelledby="beauty-skinsense-title">
          <img src={skinsenseImage} alt="Concept illustration for SkinSense" width="1454" height="1082" loading="lazy" decoding="async" />
          <div>
            <p className="service-eyebrow">Product in development</p>
            <h2 id="beauty-skinsense-title">SkinSense</h2>
            <p>SkinSense is a skincare technology project in development. It is not currently available to purchase or use.</p>
            <a className="text-link" href="/skinsense/">{signupAvailable('skinsense') ? 'Explore SkinSense updates' : 'Learn about SkinSense'} <span aria-hidden="true">→</span></a>
          </div>
        </section>
        <p className="specialty-contact">Have a question? <a href="/contact/#inquiry">Request assistance</a> or email <a href="mailto:hello@thedigitalbloom.co">hello@thedigitalbloom.co</a>.</p>
      </div>
    </main>
  )
}
