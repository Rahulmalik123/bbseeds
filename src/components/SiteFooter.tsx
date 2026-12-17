const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/#story' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms Of Service', href: '/terms-of-service' },
]

const productLinks = [
  { label: 'Wheat Seeds', href: '/?category=wheat#shop' },
  { label: 'Paddy Seeds', href: '/?category=paddy#shop' },
]

function LinkArrowBadge() {
  return (
    <span
      className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold-wash text-ink"
      aria-hidden="true"
    >
      <svg className="h-2.5 w-2.5 fill-none stroke-current stroke-[2.6]" viewBox="0 0 24 24">
        <path d="m9 6 6 6-6 6" />
      </svg>
    </span>
  )
}

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border-soft bg-white text-ink">
      <div className="px-[4%] pt-8 md:pt-10">
        <div
          className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-5 rounded-xl border border-gold-border bg-gold-wash px-6 py-7 shadow-[0_10px_24px_rgba(23,23,21,0.08)] sm:flex-row sm:items-center md:px-11 md:py-10"
          style={{
            backgroundImage:
              'repeating-radial-gradient(circle at 0 100%, rgba(138,105,0,0.08) 0, rgba(138,105,0,0.08) 18px, transparent 18px, transparent 36px)',
          }}
        >
          <div className="max-w-[580px]">
            <h2 className="m-0 font-display text-[24px] leading-[1.18] font-bold text-ink md:text-[32px]">
              Ready to Grow with BBS?
            </h2>
            <p className="mt-2.5 mb-0 text-[14px] leading-[1.6] text-text/85 md:text-[16px]">
              Join the thousands of farmers who trust Bhalsi Brother Seeds for high-quality wheat
              and paddy seeds.
            </p>
          </div>
          <a
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-dark-surface px-6 py-3 text-[15px] font-bold text-white no-underline transition-colors duration-150 hover:bg-ink"
            href="/contact"
          >
            Get In Touch
          </a>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-[4%] pt-8 pb-6 md:pt-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)_minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-8">
          <div>
            <a
              className="inline-flex h-[96px] w-[140px] items-center justify-center"
              href="/"
              aria-label="BBSeeds home"
            >
              <img
                className="block h-full w-full object-contain mix-blend-multiply"
                src="/bbs-logo.jpeg"
                alt="BBS Seeds"
              />
            </a>
            <p className="mt-2.5 mb-1.5 font-display text-[17px] italic text-ink md:text-[18px]">
              Quality seeds. Better harvests.
            </p>
            <p className="m-0 max-w-[330px] text-[14.5px] leading-[1.65] text-muted md:text-[16px]">
              Supporting farmers with dependable wheat and paddy seeds and thoughtful growing
              guidance.
            </p>
          </div>

          <div>
            <h3 className="mt-0 mb-4 border-b border-border-soft pb-2.5 text-[18px] font-bold text-ink md:text-[19px]">
              Quick Links
            </h3>
            <nav className="flex flex-col items-start gap-2.5" aria-label="Quick links">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  className="inline-flex items-center gap-2.5 text-[15px] text-muted no-underline transition-colors duration-150 hover:text-gold-dark md:text-[16px]"
                  href={link.href}
                >
                  <LinkArrowBadge />
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mt-0 mb-4 border-b border-border-soft pb-2.5 text-[18px] font-bold text-ink md:text-[19px]">
              Our Products
            </h3>
            <nav className="flex flex-col items-start gap-2.5" aria-label="Our products">
              {productLinks.map((link) => (
                <a
                  key={link.label}
                  className="inline-flex items-center gap-2.5 text-[15px] text-muted no-underline transition-colors duration-150 hover:text-gold-dark md:text-[16px]"
                  href={link.href}
                >
                  <LinkArrowBadge />
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mt-0 mb-4 border-b border-border-soft pb-2.5 text-[18px] font-bold text-ink md:text-[19px]">
              Contact Info
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2.5 text-[15px] leading-[1.6] text-muted md:text-[16px]">
                <svg
                  className="mt-1 h-[18px] w-[18px] shrink-0 fill-none stroke-gold-dark stroke-[1.9] [stroke-linecap:round] [stroke-linejoin:round]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <p className="m-0">
                  M/S BHALSI BROTHER SEEDS, Near Bhartiya Niketan Sr. Sec. School, Village -
                  Bhalsi, Teh. - Madlauda, Distt. - Panipat, Haryana
                </p>
              </div>
              <a
                className="flex items-center gap-2.5 text-[15px] text-muted no-underline transition-colors duration-150 hover:text-gold-dark md:text-[16px]"
                href="tel:+918277000075"
              >
                <svg
                  className="h-[18px] w-[18px] shrink-0 fill-none stroke-gold-dark stroke-[1.9] [stroke-linecap:round] [stroke-linejoin:round]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 19a19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-2.91-8.67A2 2 0 0 1 4.27 2.1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.25 10a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.57 1.94Z" />
                </svg>
                <span>+91 82770-00075</span>
              </a>
              <a
                className="flex items-center gap-2.5 break-all text-[15px] text-muted no-underline transition-colors duration-150 hover:text-gold-dark md:text-[16px]"
                href="mailto:bhalsibrotherseeds0075@gmail.com"
              >
                <svg
                  className="h-[18px] w-[18px] shrink-0 fill-none stroke-gold-dark stroke-[1.9] [stroke-linecap:round] [stroke-linejoin:round]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <span>bhalsibrotherseeds0075@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border-soft pt-4 text-center">
          <p className="m-0 text-[13.5px] text-muted md:text-[14px]">
            Copyright © 2026 Bhalsi Brother Seeds, All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
