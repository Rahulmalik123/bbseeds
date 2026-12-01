import { useState } from 'react'
import type { Product } from '../types'
import { products } from '../data/products'
import { ProductCard } from './ProductCard'
import { ProductEnquiryForm } from './ProductEnquiryForm'
import { ProductRating } from './ProductRating'
import { PageBanner } from './PageBanner'

type ProductDetailPageProps = {
  product: Product
}

export function ProductDetailPage({ product }: ProductDetailPageProps) {
  const galleryImages = [
    {
      src: product.packImage,
      alt: `${product.name} ${product.variety} seed packet`,
    },
    {
      src: product.image,
      alt: `${product.name} ${product.variety}`,
    },
  ]
  const [selectedImage, setSelectedImage] = useState(galleryImages[0])
  const relatedProducts = products
    .filter((relatedProduct) => relatedProduct.id !== product.id)
    .sort(
      (first, second) =>
        Number(second.category === product.category) -
        Number(first.category === product.category),
    )

  return (
    <>
      <PageBanner
        title={product.name}
        ariaLabel={`${product.name} overview`}
        backgroundImage={product.image}
        backgroundAlt={`${product.name} ${product.variety}`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Shop', href: '/#shop' },
          { label: product.name },
        ]}
      />
      <section className="product-detail-section" aria-labelledby="product-detail-title">
        <div className="product-detail-grid">
          <div className="product-detail-gallery">
            <div className="product-detail-image">
              <img src={selectedImage.src} alt={selectedImage.alt} />
              <span className="product-detail-weight-badge">{product.weight}</span>
            </div>
            <div className="product-detail-thumbnails" aria-label="Product images">
              {galleryImages.map((image) => (
                <button
                  className={
                    selectedImage.src === image.src
                      ? 'product-detail-thumbnail active'
                      : 'product-detail-thumbnail'
                  }
                  key={image.src}
                  type="button"
                  aria-label={`Show ${image.alt}`}
                  aria-pressed={selectedImage.src === image.src}
                  onClick={() => setSelectedImage(image)}
                >
                  <img src={image.src} alt="" />
                </button>
              ))}
            </div>
          </div>
          <div className="product-detail-copy">
            {product.tag && <span className="product-detail-tag">{product.tag}</span>}
            <div className="eyebrow">
              <span className="eyebrow-line" /> {product.category} seeds
            </div>
            <p className="product-detail-variety">{product.variety}</p>
            <h2 id="product-detail-title">{product.name}</h2>
            <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
            <p className="product-detail-weight">
              <strong>Net weight:</strong> {product.weight}
            </p>
            <p className="product-detail-description">{product.description}</p>
            <section className="product-detail-features" aria-labelledby="product-features-title">
              <h3 id="product-features-title">Key Features</h3>
              <ul>
                {product.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </section>
      <section className="shop-section related-products-section" aria-labelledby="related-products-title">
        <div className="section-heading">
          <h2 id="related-products-title">Related Products</h2>
        </div>
        <div className="product-grid">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} product={relatedProduct} />
          ))}
        </div>
      </section>
      <ProductEnquiryForm productName={product.name} />
    </>
  )
}
