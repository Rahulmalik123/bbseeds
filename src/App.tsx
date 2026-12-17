import { useEffect, useState } from 'react'
import './App.css'
import { products } from './data/products'
import { AboutSection } from './components/AboutSection'
import { HeroSection } from './components/HeroSection'
import { ProductDetailPage } from './components/ProductDetailPage'
import { ProductSection } from './components/ProductSection'
import { SeedHighlightsSection } from './components/SeedHighlightsSection'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { TestimonialsSection } from './components/TestimonialsSection'
import { ValuesStrip } from './components/ValuesStrip'
import { ContactPage } from './components/ContactPage'
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage'
import { TermsOfServicePage } from './components/TermsOfServicePage'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const selectedProductId = new URLSearchParams(window.location.search).get('product')
  const selectedProduct = products.find((product) => String(product.id) === selectedProductId)
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const isContactPage = pathname === '/contact'
  const isPrivacyPolicyPage = pathname === '/privacy-policy'
  const isTermsOfServicePage = pathname === '/terms-of-service'

  useEffect(() => {
    if (!selectedProduct && window.location.hash === '#shop') {
      document.getElementById('shop')?.scrollIntoView()
    }
  }, [selectedProduct])

  return (
    <div className="mx-auto w-full max-w-[1600px] overflow-x-clip bg-white">
      <SiteHeader searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <main>
        {isContactPage ? (
          <ContactPage />
        ) : isPrivacyPolicyPage ? (
          <PrivacyPolicyPage />
        ) : isTermsOfServicePage ? (
          <TermsOfServicePage />
        ) : selectedProduct ? (
          <ProductDetailPage product={selectedProduct} />
        ) : (
          <>
            <HeroSection />
            <AboutSection />
            <SeedHighlightsSection />
            <ValuesStrip />
            <ProductSection searchTerm={searchTerm} />
            <TestimonialsSection />
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
