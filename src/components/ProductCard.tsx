import type { Product } from '../types'
import { ProductRating } from './ProductRating'

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img
          src={product.packImage}
          alt={`${product.name} ${product.variety} seed bag`}
        />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
      </div>
      <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
      <a className="product-read-more" href={`/?product=${product.id}`}>
        Read More
      </a>
    </article>
  )
}
