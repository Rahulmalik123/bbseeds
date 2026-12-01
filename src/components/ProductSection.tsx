import { useState } from 'react'
import { products, productCategories } from '../data/products'
import { ProductCard } from './ProductCard'

type ProductSectionProps = {
  searchTerm: string
}

export function ProductSection({ searchTerm }: ProductSectionProps) {
  const [activeCategory, setActiveCategory] = useState(productCategories[0])
  const normalizedSearch = searchTerm.trim().toLowerCase()
  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === productCategories[0] || product.category === activeCategory
    const matchesSearch =
      !normalizedSearch ||
      `${product.name} ${product.variety} ${product.category}`
        .toLowerCase()
        .includes(normalizedSearch)

    return matchesCategory && matchesSearch
  })

  return (
    <section className="shop-section" id="shop">
      <div className="section-heading">
        <h2>Our Featured <em>Products</em></h2>
      </div>
      <div className="shop-toolbar">
        <div className="category-tabs" role="group" aria-label="Filter seeds by category">
          {productCategories.map((category) => (
            <button
              className={activeCategory === category ? 'category-tab active' : 'category-tab'}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      {visibleProducts.length > 0 ? (
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="empty-results" role="status">
          No seeds match “{searchTerm}”. Try another search.
        </p>
      )}
    </section>
  )
}
