import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowIcon, SearchIcon } from './icons'

type SiteHeaderProps = {
  searchTerm: string
  onSearchChange: (value: string) => void
}

const SEARCH_PLACEHOLDER = 'Search...'

export function SiteHeader({ searchTerm, onSearchChange }: SiteHeaderProps) {
  const headerRef = useRef<HTMLElement>(null)
  const productDropdownRef = useRef<HTMLDetailsElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)
  const [currentHash, setCurrentHash] = useState(() => window.location.hash)
  const [typedLength, setTypedLength] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const hasProductQuery = new URLSearchParams(window.location.search).has('product')
  const isContactActive = pathname === '/contact'
  const isProductActive = hasProductQuery || (pathname === '/' && currentHash === '#shop')
  const isAboutActive = pathname === '/' && currentHash === '#story'
  const isHomeActive = pathname === '/' && !hasProductQuery && !isAboutActive && !isProductActive

  useEffect(() => {
    function syncHash() {
      setCurrentHash(window.location.hash)
    }

    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      const dropdown = productDropdownRef.current
      if (dropdown && event.target instanceof Node && !dropdown.contains(event.target)) {
        dropdown.open = false
      }

      const header = headerRef.current
      if (header && event.target instanceof Node && !header.contains(event.target)) {
        setIsMobileMenuOpen(false)
        setIsMobileSearchOpen(false)
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
        setIsMobileSearchOpen(false)
        if (productDropdownRef.current) productDropdownRef.current.open = false
      }
    }

    function closeOnResize() {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false)
        setIsMobileSearchOpen(false)
      }
    }

    document.addEventListener('click', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', closeOnResize)
    return () => {
      document.removeEventListener('click', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('resize', closeOnResize)
    }
  }, [])

  useEffect(() => {
    if (isMobileSearchOpen) {
      searchInputRef.current?.focus()
    }
  }, [isMobileSearchOpen])

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const previousBodyOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    if (searchTerm.length > 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const delay = isDeleting
      ? typedLength === 0
        ? 300
        : 60
      : typedLength === SEARCH_PLACEHOLDER.length
        ? 1400
        : 110

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (typedLength < SEARCH_PLACEHOLDER.length) {
          setTypedLength((length) => length + 1)
        } else {
          setIsDeleting(true)
        }
      } else if (typedLength > 0) {
        setTypedLength((length) => length - 1)
      } else {
        setIsDeleting(false)
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [isDeleting, searchTerm.length, typedLength])

  const searchPlaceholder =
    searchTerm.length > 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? SEARCH_PLACEHOLDER
      : SEARCH_PLACEHOLDER.slice(0, typedLength)

  function searchProducts(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsMobileMenuOpen(false)
    const shop = document.getElementById('shop')
    if (shop) {
      shop.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.location.href = '/#shop'
    }
  }

  function closeProductDropdown() {
    if (productDropdownRef.current) productDropdownRef.current.open = false
  }

  function closeMobileMenu() {
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="md:sticky md:top-0 md:z-[1000]">
      <div className="flex flex-nowrap items-center justify-center gap-x-3 gap-y-1.5 border-b border-border bg-gold-wash px-[3%] py-2 text-[12px] font-semibold text-ink md:flex-wrap md:gap-x-7 md:px-[7.2%] md:text-[13.5px]">
        <a
          className="inline-flex shrink-0 items-center gap-[5px] whitespace-nowrap text-ink transition-colors duration-150 hover:text-gold-dark md:gap-[7px]"
          href="tel:+918277000075"
        >
          <svg
            className="h-3.5 w-3.5 shrink-0 fill-none stroke-gold-dark stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round] md:h-[15px] md:w-[15px]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 19a19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-2.91-8.67A2 2 0 0 1 4.27 2.1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.25 10a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.57 1.94Z" />
          </svg>
          <span>+91 82770-00075</span>
        </a>
        <a
          className="inline-flex min-w-0 items-center gap-[5px] whitespace-nowrap text-ink transition-colors duration-150 hover:text-gold-dark md:gap-[7px]"
          href="mailto:bhalsibrotherseeds0075@gmail.com"
        >
          <svg
            className="h-3.5 w-3.5 shrink-0 fill-none stroke-gold-dark stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round] md:h-[15px] md:w-[15px]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <span className="md:hidden">bhalsi...0075@gmail.com</span>
          <span className="hidden md:inline">bhalsibrotherseeds0075@gmail.com</span>
        </a>
      </div>
      <header
        className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-[clamp(12px,1.5vw,22px)] gap-y-1.5 bg-white px-[4%] pt-1.5 [grid-template-areas:'logo_actions'_'search_search'] md:grid-cols-[auto_minmax(180px,1fr)_max-content] md:gap-y-0 md:py-0 md:[grid-template-areas:none]"
        ref={headerRef}
      >
        <a
          className="inline-flex shrink-0 items-center justify-center justify-self-start self-center [grid-area:logo] md:[grid-area:auto]"
          href="/"
          aria-label="BBSeeds home"
        >
          <img
            className="block h-[56px] w-[64px] object-contain mix-blend-multiply md:h-[84px] md:w-[96px]"
            src="/bbs-logo.jpeg"
            alt="BBS Seeds"
          />
        </a>
        <form
          className={`${
            isMobileSearchOpen ? 'mb-1.5 block' : 'hidden'
          } relative h-[36px] w-full [grid-area:search] md:mb-0 md:block md:h-[48px] md:w-[min(100%,340px)] md:justify-self-center md:[grid-area:auto]`}
          role="search"
          onSubmit={searchProducts}
        >
          <label className="sr-only" htmlFor="seed-search">Search seeds</label>
          <input
            ref={searchInputRef}
            id="seed-search"
            className="h-full w-full rounded-[22px] border border-gold-border bg-surface pr-3.5 pl-10 text-[14px] text-ink outline-none placeholder:text-muted-soft focus:border-gold-dark focus:shadow-[0_0_0_2px_#d6bd6933] md:pr-[15px] md:pl-12 md:text-[16px]"
            type="search"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <button
            className="absolute top-1/2 left-1 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-gold-dark focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-gold-border md:left-[5px] md:h-9 md:w-9 [&_svg]:h-[18px] [&_svg]:w-[18px] md:[&_svg]:h-5 md:[&_svg]:w-5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-[1.8]"
            type="submit"
            aria-label="Search"
          >
            <SearchIcon />
          </button>
        </form>
        <nav
          className="hidden items-center gap-[clamp(12px,1.5vw,24px)] md:flex"
          aria-label="Main navigation"
        >
          <a
            className={`text-[14px] lg:text-[16px] transition-colors duration-150 hover:text-gold-dark ${
              isHomeActive ? 'font-bold text-gold-dark' : 'font-medium'
            }`}
            href="/"
          >
            Home
          </a>
          <a
            className={`text-[14px] lg:text-[16px] transition-colors duration-150 hover:text-gold-dark ${
              isAboutActive ? 'font-bold text-gold-dark' : 'font-medium'
            }`}
            href="/#story"
          >
            About Us
          </a>
          <details className="group relative" ref={productDropdownRef}>
            <summary
              className={`flex cursor-pointer list-none items-center gap-[5px] text-[14px] lg:text-[16px] transition-colors duration-150 hover:text-gold-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-border [&::-webkit-details-marker]:hidden ${
                isProductActive ? 'font-bold text-gold-dark' : 'font-medium'
              }`}
            >
              Product
              <svg
                className="h-3.5 w-3.5 fill-none stroke-current stroke-[1.7] transition-transform duration-150 group-open:rotate-180"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="m5 7.5 5 5 5-5" />
              </svg>
            </summary>
            <div className="absolute top-[calc(100%+12px)] -left-3.5 z-[4] flex min-w-[175px] flex-col gap-0.5 border border-border bg-surface p-[7px] shadow-[0_8px_20px_#342b0c1a]">
              <a
                className="whitespace-nowrap px-[11px] py-2.5 text-[13px] hover:bg-gold-tint"
                href="/?category=wheat#shop"
                onClick={closeProductDropdown}
              >
                Wheat Seeds
              </a>
              <a
                className="whitespace-nowrap px-[11px] py-2.5 text-[13px] hover:bg-gold-tint"
                href="/?category=paddy#shop"
                onClick={closeProductDropdown}
              >
                Paddy Seeds
              </a>
            </div>
          </details>
          <a
            className={`text-[14px] lg:text-[16px] transition-colors duration-150 hover:text-gold-dark ${
              isContactActive ? 'font-bold text-gold-dark' : 'font-medium'
            }`}
            href="/contact"
          >
            Contact
          </a>
        </nav>
        <div className="flex items-center gap-1 [grid-area:actions] md:hidden">
          <a className="hidden" href="/contact">
            Enquiry Now <ArrowIcon />
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border-0 bg-transparent p-0 text-gold-dark transition-colors duration-150 hover:bg-gold-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-border [&_svg]:h-5 [&_svg]:w-5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-[1.9]"
            aria-expanded={isMobileSearchOpen}
            aria-controls="seed-search"
            aria-label={isMobileSearchOpen ? 'Close search' : 'Open search'}
            onClick={() => {
              setIsMobileMenuOpen(false)
              setIsMobileSearchOpen((open) => !open)
            }}
          >
            <SearchIcon />
          </button>
          <button
            type="button"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border-0 bg-gold-tint p-0 text-ink transition-colors duration-150 hover:bg-gold-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-border"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => {
              setIsMobileSearchOpen(false)
              setIsMobileMenuOpen((open) => !open)
            }}
          >
            {isMobileMenuOpen ? (
              <svg
                className="h-[22px] w-[22px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                className="h-[22px] w-[22px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
        <div
          className={`fixed inset-0 z-[1001] bg-black/58 transition-all duration-250 md:hidden ${
            isMobileMenuOpen ? 'visible pointer-events-auto opacity-100' : 'invisible pointer-events-none opacity-0'
          }`}
          aria-hidden="true"
          onClick={closeMobileMenu}
        />
        <nav
          id="mobile-navigation"
          className={`fixed top-0 right-0 bottom-0 z-[1002] flex w-[50vw] min-w-[210px] max-w-[320px] flex-col overflow-y-auto border-l border-border bg-white px-5 pt-4 pb-7 shadow-[-10px_0_28px_rgba(0,0,0,0.24)] transition-all duration-250 md:hidden ${
            isMobileMenuOpen
              ? 'visible pointer-events-auto translate-x-0'
              : 'invisible pointer-events-none translate-x-full'
          }`}
          aria-label="Mobile navigation"
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="mb-1.5 flex items-center justify-end border-b border-border pb-3">
            <button
              type="button"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent p-0 text-ink"
              aria-label="Close navigation menu"
              onClick={closeMobileMenu}
            >
              <svg
                className="h-[18px] w-[18px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <a
            className={`flex items-center justify-between border-b border-border px-1 py-3 text-[16px] hover:text-gold-dark ${
              isHomeActive ? 'font-bold text-gold-dark' : 'font-semibold text-ink'
            }`}
            href="/"
            onClick={closeMobileMenu}
            tabIndex={isMobileMenuOpen ? 0 : -1}
          >
            Home
          </a>
          <a
            className={`flex items-center justify-between border-b border-border px-1 py-3 text-[16px] hover:text-gold-dark ${
              isAboutActive ? 'font-bold text-gold-dark' : 'font-semibold text-ink'
            }`}
            href="/#story"
            onClick={closeMobileMenu}
            tabIndex={isMobileMenuOpen ? 0 : -1}
          >
            About Us
          </a>
          <details className="group">
            <summary
              className={`flex cursor-pointer list-none items-center justify-between border-b border-border px-1 py-3 text-[16px] hover:text-gold-dark [&::-webkit-details-marker]:hidden ${
                isProductActive ? 'font-bold text-gold-dark' : 'font-semibold text-ink'
              }`}
              tabIndex={isMobileMenuOpen ? 0 : -1}
            >
              Product
              <svg
                className="h-3.5 w-3.5 fill-none stroke-current stroke-[1.7] transition-transform duration-150 group-open:rotate-180"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="m5 7.5 5 5 5-5" />
              </svg>
            </summary>
            <div className="flex flex-col border-b border-border bg-surface pt-1 pb-2 pl-4">
              <a
                className="px-2 py-2.5 text-[15px] font-medium text-muted hover:text-gold-dark"
                href="/?category=wheat#shop"
                onClick={closeMobileMenu}
                tabIndex={isMobileMenuOpen ? 0 : -1}
              >
                Wheat Seeds
              </a>
              <a
                className="px-2 py-2.5 text-[15px] font-medium text-muted hover:text-gold-dark"
                href="/?category=paddy#shop"
                onClick={closeMobileMenu}
                tabIndex={isMobileMenuOpen ? 0 : -1}
              >
                Paddy Seeds
              </a>
            </div>
          </details>
          <a
            className={`flex items-center justify-between px-1 py-3 text-[16px] hover:text-gold-dark ${
              isContactActive ? 'font-bold text-gold-dark' : 'font-semibold text-ink'
            }`}
            href="/contact"
            onClick={closeMobileMenu}
            tabIndex={isMobileMenuOpen ? 0 : -1}
          >
            Contact
          </a>
        </nav>
      </header>
    </div>
  )
}
