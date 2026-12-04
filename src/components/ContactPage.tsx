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

      <section className="bg-white px-[6%] py-11 md:px-[9%] md:py-[76px]" aria-label="Contact information and enquiry form">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-8 md:gap-[clamp(40px,7vw,90px)] lg:grid-cols-[minmax(0,0.85fr)_minmax(420px,1.15fr)]">
          <div>
            <h2 className="mt-0 mb-3.5 font-display text-[24px] text-ink md:mb-[22px] md:text-[clamp(32px,4vw,46px)]">
              Contact Information
            </h2>
            <p className="mb-4 text-[14px] leading-[1.65] text-muted md:text-[15px] md:leading-[1.8]">
              Welcome to Bhalsi Brother Seeds! We provide quality hybrid seeds
              and practical farming solutions to support stronger, healthier harvests.
            </p>
            <p className="mb-4 text-[14px] leading-[1.65] text-muted md:text-[15px] md:leading-[1.8]">
              If you have questions or would like to learn more about our products and
              services, contact our team. We are here to help you choose the right seed
              for your field.
            </p>

            <div className="mt-[30px] grid gap-[22px]">
              <div>
                <h3 className="mt-0 mb-1.5 text-[16px] font-bold text-ink">Our Location</h3>
                <p className="m-0 leading-[1.7] text-muted">
                  M/S BHALSI BROTHER SEEDS, Near Bhartiya Niketan Sr. Sec. School, Village - Bhalsi,
                  Teh. - Madlauda, Distt. - Panipat, Haryana
                </p>
              </div>
              <div>
                <h3 className="mt-0 mb-1.5 text-[16px] font-bold text-ink">Phone Number</h3>
                <a
                  className="font-semibold leading-[1.7] text-gold-dark underline"
                  href="tel:+918277000075"
                >
                  +91 82770-00075
                </a>
              </div>
              <div>
                <h3 className="mt-0 mb-1.5 text-[16px] font-bold text-ink">Email Address</h3>
                <a
                  className="font-semibold leading-[1.7] text-gold-dark underline"
                  href="mailto:bhalsibrotherseeds0075@gmail.com"
                >
                  bhalsibrotherseeds0075@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="max-w-[720px] [&>section]:border [&>section]:border-border [&>section]:p-6 [&>section]:px-[18px] md:[&>section]:p-9 [&_h2]:text-[24px] md:[&_h2]:text-[34px] [&_header]:mb-6">
            <ProductEnquiryForm productName="General seed enquiry" />
          </div>
        </div>
      </section>

      <section className="h-[300px] w-full border-t border-border bg-photo-placeholder md:h-[420px]" aria-label="Our location map">
        <iframe
          className="block h-full w-full border-0"
          title="BBSeeds location map"
          src="https://www.google.com/maps?q=Bhalsi%2C%20Madlauda%2C%20Panipat%2C%20Haryana&z=13&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  )
}
