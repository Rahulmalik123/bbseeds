import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowIcon, SearchIcon } from './icons'

type SiteHeaderProps = {
  searchTerm: string
  onSearchChange: (value: string) => void
}

const SEARCH_PLACEHOLDERS = [
  'Search vegetable seed...',
  'Search field seed...',
  'Search flower seed...',
]

export function SiteHeader({ searchTerm, onSearchChange }: SiteHeaderProps) {
  const headerRef = useRef<HTMLElement>(null)
  const productDropdownRef = useRef<HTMLDetailsElement>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [currentHash, setCurrentHash] = useState(() => window.location.hash)
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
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
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
        if (productDropdownRef.current) productDropdownRef.current.open = false
      }
    }

    function closeOnResize() {
      if (window.innerWidth > 700) {
        setIsMobileMenuOpen(false)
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

    const activePhrase = SEARCH_PLACEHOLDERS[placeholderIndex]
    const delay = isDeleting
      ? typedLength === 0
        ? 250
        : 45
      : typedLength === activePhrase.length
        ? 1400
        : 85

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (typedLength < activePhrase.length) {
          setTypedLength((length) => length + 1)
        } else {
          setIsDeleting(true)
        }
      } else if (typedLength > 0) {
        setTypedLength((length) => length - 1)
      } else {
        setIsDeleting(false)
        setPlaceholderIndex((index) => (index + 1) % SEARCH_PLACEHOLDERS.length)
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [isDeleting, placeholderIndex, searchTerm.length, typedLength])

  const searchPlaceholder =
    searchTerm.length > 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'Search seeds...'
      : SEARCH_PLACEHOLDERS[placeholderIndex].slice(0, typedLength)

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
    <header className="site-header" ref={headerRef}>
      <a className="brand-logo-link" href="/" aria-label="BBSeeds home">
        <img className="brand-logo" src="/bbs-logo.jpeg" alt="BBS Seeds" />
      </a>
      <form className="header-search" role="search" onSubmit={searchProducts}>
        <label className="sr-only" htmlFor="seed-search">Search seeds</label>
        <input
          id="seed-search"
          type="search"
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <button type="submit" aria-label="Search">
          <SearchIcon />
        </button>
      </form>
      <nav className="main-nav" aria-label="Main navigation">
        <a className={isHomeActive ? 'is-active' : undefined} href="/">Home</a>
        <a className={isAboutActive ? 'is-active' : undefined} href="/#story">About Us</a>
        <details className={`nav-dropdown${isProductActive ? ' is-active' : ''}`} ref={productDropdownRef}>
          <summary>
            Product
            <svg className="nav-dropdown-chevron" viewBox="0 0 20 20" aria-hidden="true">
              <path d="m5 7.5 5 5 5-5" />
            </svg>
          </summary>
          <div className="nav-dropdown-menu">
            <a href="/#shop" onClick={closeProductDropdown}>Field Crop</a>
            <a href="/#shop" onClick={closeProductDropdown}>Vegetable Crop</a>
          </div>
        </details>
        <a className={isContactActive ? 'is-active' : undefined} href="/contact">Contact</a>
      </nav>
      <div className="header-actions">
        <a className="header-shop-cta" href="/contact">Enquiry Now <ArrowIcon /></a>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          {isMobileMenuOpen ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </div>
      <div
        className={`mobile-nav-backdrop${isMobileMenuOpen ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={closeMobileMenu}
      />
      <nav
        id="mobile-navigation"
        className={`mobile-nav${isMobileMenuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mobile-nav-header">
          <button
            type="button"
            className="mobile-nav-close"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <a
          className={isHomeActive ? 'is-active' : undefined}
          href="/"
          onClick={closeMobileMenu}
          tabIndex={isMobileMenuOpen ? 0 : -1}
        >
          Home
        </a>
        <a
          className={isAboutActive ? 'is-active' : undefined}
          href="/#story"
          onClick={closeMobileMenu}
          tabIndex={isMobileMenuOpen ? 0 : -1}
        >
          About Us
        </a>
        <details className={`mobile-nav-dropdown${isProductActive ? ' is-active' : ''}`}>
          <summary tabIndex={isMobileMenuOpen ? 0 : -1}>
            Product
            <svg className="nav-dropdown-chevron" viewBox="0 0 20 20" aria-hidden="true">
              <path d="m5 7.5 5 5 5-5" />
            </svg>
          </summary>
          <div className="mobile-nav-submenu">
            <a href="/#shop" onClick={closeMobileMenu} tabIndex={isMobileMenuOpen ? 0 : -1}>
              Field Crop
            </a>
            <a href="/#shop" onClick={closeMobileMenu} tabIndex={isMobileMenuOpen ? 0 : -1}>
              Vegetable Crop
            </a>
          </div>
        </details>
        <a
          className={isContactActive ? 'is-active' : undefined}
          href="/contact"
          onClick={closeMobileMenu}
          tabIndex={isMobileMenuOpen ? 0 : -1}
        >
          Contact
        </a>
      </nav>
    </header>
  )
}
