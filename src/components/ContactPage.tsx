import { ProductEnquiryForm } from './ProductEnquiryForm'
import { PageBanner } from './PageBanner'

export function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        titleId="contact-page-title"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]}
      />

      <section className="contact-section" aria-label="Contact information and enquiry form">
        <div className="contact-grid">
          <div className="contact-information">
            <h2>Contact Information</h2>
            <p>
              Welcome to Bhalsi Brother Seeds Pvt. Ltd.! We provide quality hybrid seeds
              and practical farming solutions to support stronger, healthier harvests.
            </p>
            <p>
              If you have questions or would like to learn more about our products and
              services, contact our team. We are here to help you choose the right seed
              for your field.
            </p>

            <div className="contact-detail-list">
              <div className="contact-detail">
                <h3>Our Location</h3>
                <p>Hisar, Haryana (Demo address)</p>
              </div>
              <div className="contact-detail">
                <h3>Phone Number</h3>
                <a href="tel:+918277000075">+91 82770-00075</a>
              </div>
              <div className="contact-detail">
                <h3>Email Address</h3>
                <a href="mailto:bhalsibrotherseeds0075@gmail.com">
                  bhalsibrotherseeds0075@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            <ProductEnquiryForm productName="General seed enquiry" />
          </div>
        </div>
      </section>

      <section className="contact-map-section" aria-label="Our location map">
        <iframe
          title="BBSeeds location map"
          src="https://www.google.com/maps?q=Hisar%2C%20Haryana&z=12&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  )
}
