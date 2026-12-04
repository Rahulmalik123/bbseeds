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
      <section
        className="min-h-[calc(100vh-190px)] bg-white px-[6%] pt-[34px] pb-[52px] md:px-[5%] md:pt-10 md:pb-16 lg:px-[9%] lg:pt-12 lg:pb-[86px]"
        aria-labelledby="product-detail-title"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-[30px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-[clamp(32px,6vw,78px)]">
          <div>
            <div className="relative flex h-[280px] items-center justify-center overflow-hidden rounded-[22px] border border-border bg-white md:h-[360px] lg:h-[460px]">
              <img
                className="block h-[280px] w-full object-contain p-7 md:h-[360px] lg:h-[460px]"
                src={selectedImage.src}
                alt={selectedImage.alt}
              />
              <span className="absolute right-[18px] bottom-[18px] rounded-[6px] border border-gold-border bg-gold-pale px-3 py-1.5 text-[10px] font-bold tracking-[0.9px] uppercase text-ink">
                {product.weight}
              </span>
            </div>
            <div className="mt-3.5 flex gap-3" aria-label="Product images">
              {galleryImages.map((image) => (
                <button
                  className={`h-[76px] w-[76px] cursor-pointer overflow-hidden rounded-xl border bg-white p-1.5 transition-colors duration-150 ${
                    selectedImage.src === image.src ? 'border-2 border-gold' : 'border-border'
                  }`}
                  key={image.src}
                  type="button"
                  aria-label={`Show ${image.alt}`}
                  aria-pressed={selectedImage.src === image.src}
                  onClick={() => setSelectedImage(image)}
                >
                  <img className="block h-full w-full object-contain" src={image.src} alt="" />
                </button>
              ))}
            </div>
          </div>
          <div>
            {product.tag && (
              <span className="mb-3.5 inline-block rounded-[5px] bg-ink px-2.5 py-[5px] text-[10px] font-bold tracking-[0.9px] uppercase text-white">
                {product.tag}
              </span>
            )}
            <div className="flex items-center gap-[9px] text-[9px] font-bold tracking-[1.35px] uppercase text-gold-dark">
              <span className="h-px w-[22px] bg-gold-line" /> {product.category} seeds
            </div>
            <p className="mt-2.5 mb-0 text-[16px] font-medium text-muted md:text-[20px]">
              {product.variety}
            </p>
            <h2
              id="product-detail-title"
              className="mt-3 mb-0 font-display text-[clamp(24px,6.5vw,30px)] leading-[1.08] font-normal tracking-[-1px] text-ink md:text-[clamp(36px,4vw,48px)]"
            >
              {product.name}
            </h2>
            <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
            <p className="mt-4 mb-0 text-[13.5px] leading-[1.65] text-ink md:text-[14px]">
              <strong className="text-muted">Net weight:</strong> {product.weight}
            </p>
            <p className="mt-4 mb-0 max-w-[540px] text-[13.5px] leading-[1.65] text-muted md:text-[14px] md:leading-[1.8]">
              {product.description}
            </p>
            <section className="mt-[26px]" aria-labelledby="product-features-title">
              <h3
                id="product-features-title"
                className="mt-0 mb-2.5 font-display text-[17px] font-bold text-ink md:text-[20px]"
              >
                Key Features
              </h3>
              <ul className="m-0 pl-5 text-muted">
                {product.features.map((feature) => (
                  <li className="mb-1.5 text-[13.5px] leading-[1.65] md:text-[14px] md:leading-[1.7]" key={feature}>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </section>
      <section
        className="border-t border-border bg-white px-[6%] py-[52px] md:px-[5%] md:pt-[76px] md:pb-[92px] lg:px-[9%]"
        aria-labelledby="related-products-title"
      >
        <div className="mb-8 flex items-end justify-center gap-6 text-center md:justify-between md:text-left">
          <h2
            id="related-products-title"
            className="m-0 font-display text-[26px] leading-[1.15] font-normal tracking-[-0.6px] text-ink md:max-w-[520px] md:text-[clamp(38px,4vw,50px)] md:leading-[1.06]"
          >
            Related Products
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-x-2.5 gap-y-3.5 md:grid-cols-3 md:gap-[13px] lg:gap-7">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} product={relatedProduct} />
          ))}
        </div>
      </section>
      <ProductEnquiryForm productName={product.name} />
    </>
  )
}
