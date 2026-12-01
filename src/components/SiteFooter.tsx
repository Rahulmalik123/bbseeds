export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <a className="brand-logo-link footer-logo-link" href="/" aria-label="BBSeeds home">
          <img className="brand-logo" src="/bbs-logo.jpeg" alt="BBS Seeds" />
        </a>
        <p className="footer-tagline">Quality seeds. Better harvests.</p>
        <p className="footer-description">
          Supporting farmers with dependable seeds and thoughtful growing guidance.
        </p>
      </div>
      <div className="footer-links-column">
        <h2>Useful Links</h2>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="/">Home</a>
          <a href="/#story">About Us</a>
          <a href="/#shop">Field Crop</a>
          <a href="/#shop">Vegetable Crop</a>
          <a href="/contact">Enquiry Now</a>
          <a href="/contact">Contact</a>
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-of-service">Terms Of Service</a>
        </nav>
      </div>
      <div className="footer-contact">
        <h2>Contact Details</h2>
        <div className="footer-contact-item">
          <svg className="footer-contact-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <p>Hisar, Haryana (Demo address)</p>
        </div>
        <a className="footer-contact-item" href="tel:+918277000075">
          <svg className="footer-contact-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 19a19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-2.91-8.67A2 2 0 0 1 4.27 2.1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.25 10a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.57 1.94Z" />
          </svg>
          82770-00075
        </a>
        <a className="footer-contact-item" href="mailto:bhalsibrotherseeds0075@gmail.com">
          <svg className="footer-contact-icon" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          bhalsibrotherseeds0075@gmail.com
        </a>
      </div>
      <div className="footer-bottom">
        <p>Copyright © 2026 Bhalsi Brother Seeds Pvt. Ltd., All Rights Reserved.</p>
      </div>
    </footer>
  )
}
