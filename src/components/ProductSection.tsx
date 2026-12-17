import { useState } from 'react'
import { products, productCategories } from '../data/products'
import { ProductCard } from './ProductCard'

type ProductSectionProps = {
  searchTerm: string
}

export function ProductSection({ searchTerm }: ProductSectionProps) {
  const [activeCategory, setActiveCategory] = useState(() => {
    const requestedCategory = new URLSearchParams(window.location.search).get('category')
    return (
      productCategories.find(
        (category) => category.toLowerCase() === requestedCategory?.toLowerCase(),
      ) ?? productCategories[0]
    )
  })
  const normalizedSearch = searchTerm.trim().toLowerCase()
  const searchCategory = productCategories.find(
    (category) =>
      category !== productCategories[0] &&
      normalizedSearch.split(/\s+/).includes(category.toLowerCase()),
  )
  const selectedCategory = searchCategory ?? activeCategory

  function selectCategory(category: string) {
    setActiveCategory(category)

    const url = new URL(window.location.href)
    if (category === productCategories[0]) {
      url.searchParams.delete('category')
    } else {
      url.searchParams.set('category', category.toLowerCase())
    }
    window.history.replaceState(window.history.state, '', url)
  }

  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === productCategories[0] || product.category === selectedCategory
    const matchesSearch =
      !normalizedSearch ||
      `${product.name} ${product.variety} ${product.category}`
        .toLowerCase()
        .includes(normalizedSearch)

    return matchesCategory && matchesSearch
  })

  return (
    <section
      className="bg-white px-[6%] py-[52px] md:px-[5%] md:pt-[76px] md:pb-[92px] lg:px-[9%]"
      id="shop"
    >
      <div className="mb-[26px] flex flex-col items-center gap-[22px] md:mb-7 md:flex-row md:items-end md:justify-between md:gap-6">
        <h2 className="m-0 text-center font-display text-[26px] leading-[1.15] font-normal tracking-[-0.6px] text-ink md:max-w-[520px] md:text-left md:text-[clamp(38px,4vw,50px)] md:leading-[1.06]">
          Our Featured <em className="italic text-gold">Products</em>
        </h2>
        <div className="flex flex-wrap justify-center gap-px md:justify-end md:gap-2" role="group" aria-label="Filter seeds by category">
          {productCategories.map((category) => (
            <button
              className={`cursor-pointer border-0 px-2.5 py-2 text-[12px] font-semibold transition-all duration-150 md:px-3.5 md:py-2 md:text-[13px] ${
                selectedCategory === category
                  ? 'bg-[#1f5d35] text-white'
                  : 'bg-transparent text-muted hover:bg-gold-tint hover:text-ink'
              }`}
              key={category}
              onClick={() => selectCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      {visibleProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-2.5 gap-y-3.5 md:grid-cols-3 md:gap-[13px] lg:gap-7">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="py-[46px] text-center text-[15px] text-muted" role="status">
          No seeds match “{searchTerm}”. Try another search.
        </p>
      )}
    </section>
  )
}
